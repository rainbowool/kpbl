import React, { useState } from 'react';
import { ChevronLeft, Sparkles, Upload, Loader2, Plus, X, List } from 'lucide-react';
import { Product, ProductOption } from '../types';
import { generateProductDescription } from '../services/geminiService';
import { saveProduct } from '../services/mockDb';

interface AddProductProps {
  onBack: () => void;
  onSuccess: () => void;
}

export const AddProduct: React.FC<AddProductProps> = ({ onBack, onSuccess }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [options, setOptions] = useState<ProductOption[]>([]);
  const [newOptionName, setNewOptionName] = useState('');
  const [isAddingOption, setIsAddingOption] = useState(false);

  const handleAIWrite = async () => {
    if (!name) return alert('请先输入宝贝名称哦~');
    setIsGenerating(true);
    try {
      const text = await generateProductDescription(name);
      setDescription(text);
    } catch (e) {
      console.error(e);
      alert('AI 罢工了，稍后再试~');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddOptionGroup = () => {
    if (!newOptionName.trim()) return;
    const newOption: ProductOption = {
      id: Date.now().toString(),
      name: newOptionName,
      values: []
    };
    setOptions([...options, newOption]);
    setNewOptionName('');
    setIsAddingOption(false);
  };

  const handleAddOptionValue = (optionId: string, valueName: string) => {
    if (!valueName.trim()) return;
    setOptions(options.map(opt => {
      if (opt.id === optionId) {
        return { ...opt, values: [...opt.values, valueName] };
      }
      return opt;
    }));
  };

  const handleDeleteOptionGroup = (optionId: string) => {
    setOptions(options.filter(opt => opt.id !== optionId));
  };

  const handleDeleteOptionValue = (optionId: string, valueIdx: number) => {
    setOptions(options.map(opt => {
        if (opt.id === optionId) {
            const newValues = [...opt.values];
            newValues.splice(valueIdx, 1);
            return { ...opt, values: newValues };
        }
        return opt;
    }));
  };

  const handleSubmit = () => {
    if (!name || !imagePreview) return alert('请填写名称并上传美图');
    const validOptions = options.filter(opt => opt.values.length > 0);
    const newProduct: Product = {
      id: Date.now().toString(),
      name,
      price: price ? parseFloat(price) : undefined,
      description: description || '暂无描述',
      image: imagePreview,
      options: validOptions,
      createdAt: Date.now()
    };
    saveProduct(newProduct);
    onSuccess();
  };

  return (
    <div className="min-h-screen bg-[#FFF0F5] pb-20">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm px-4 py-4 flex items-center sticky top-0 z-10 rounded-b-3xl shadow-sm">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-600 hover:bg-pink-50 rounded-full transition-colors">
          <ChevronLeft />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-8 text-gray-800">上架宝贝</h1>
      </div>

      <div className="p-5 space-y-6">
        {/* Image Upload */}
        <div className="flex flex-col items-center">
          <label className="w-full aspect-square rounded-3xl bg-white border-2 border-dashed border-[#FFC2D1] flex flex-col items-center justify-center cursor-pointer overflow-hidden relative group hover:border-[#FF8FAB] transition-colors shadow-sm">
             {imagePreview ? (
               <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
             ) : (
               <>
                 <div className="bg-pink-50 p-4 rounded-full mb-3">
                    <Upload className="text-[#FF8FAB]" size={28} />
                 </div>
                 <span className="text-[#FF8FAB] text-sm font-medium">点击上传美图</span>
               </>
             )}
             <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
          </label>
        </div>

        {/* Inputs */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">宝贝名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：超级好喝的啵啵奶茶"
              className="w-full p-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-[#FFC2D1] placeholder-gray-300 shadow-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">价格 (元) <span className="text-gray-400 font-normal text-xs">- 不填就是面议哦</span></label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full p-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-[#FFC2D1] placeholder-gray-300 shadow-sm"
            />
          </div>

           {/* 商品规格区域 */}
           <div>
            <div className="flex justify-between items-center mb-2 ml-1">
                <label className="block text-sm font-bold text-gray-700">规格 (如：甜度/颜色)</label>
            </div>
            
            <div className="space-y-3">
                {options.map((option) => (
                    <div key={option.id} className="bg-white p-4 rounded-2xl shadow-sm border border-pink-50">
                        <div className="flex justify-between items-center mb-3">
                            <span className="font-bold text-gray-800">{option.name}</span>
                            <button onClick={() => handleDeleteOptionGroup(option.id)} className="text-gray-400 p-1 hover:text-red-400">
                                <X size={16} />
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {option.values.map((val, idx) => (
                                <span key={idx} className="bg-[#FFF0F5] text-[#FF8FAB] text-xs px-3 py-1.5 rounded-xl font-medium flex items-center gap-1 border border-pink-100">
                                    {val}
                                    <button onClick={() => handleDeleteOptionValue(option.id, idx)} className="text-[#FF8FAB]/60 hover:text-[#FF8FAB]"><X size={12} /></button>
                                </span>
                            ))}
                        </div>
                        <input
                            type="text"
                            placeholder="+ 添加选项 (如: 半糖, 回车添加)"
                            className="w-full text-xs p-3 bg-[#FAFAFA] rounded-xl border-none focus:ring-1 focus:ring-[#FF8FAB]"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    handleAddOptionValue(option.id, e.currentTarget.value);
                                    e.currentTarget.value = '';
                                }
                            }}
                        />
                    </div>
                ))}

                {isAddingOption ? (
                    <div className="flex gap-2 animate-in fade-in">
                        <input 
                            autoFocus
                            type="text" 
                            value={newOptionName}
                            onChange={e => setNewOptionName(e.target.value)}
                            placeholder="规格名称 (如: 甜度)" 
                            className="flex-1 p-3 border-none bg-white rounded-2xl text-sm shadow-sm focus:ring-2 focus:ring-[#FF8FAB]"
                        />
                        <button onClick={handleAddOptionGroup} className="bg-[#FF8FAB] text-white px-4 rounded-2xl text-sm font-bold shadow-pink-200 shadow-md">确定</button>
                        <button onClick={() => setIsAddingOption(false)} className="text-gray-400 px-2 text-sm">取消</button>
                    </div>
                ) : (
                    <button 
                        onClick={() => setIsAddingOption(true)}
                        className="w-full py-3 border-2 border-dashed border-[#FFC2D1] rounded-2xl text-[#FF8FAB] text-sm flex items-center justify-center gap-2 hover:bg-white hover:border-[#FF8FAB] transition-colors font-medium"
                    >
                        <Plus size={18} /> 添加规格
                    </button>
                )}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 ml-1">
              <label className="block text-sm font-bold text-gray-700">宝贝描述</label>
              <button
                onClick={handleAIWrite}
                disabled={isGenerating || !name}
                className={`text-xs flex items-center gap-1 px-3 py-1.5 rounded-full font-medium transition-all ${name ? 'bg-gradient-to-r from-[#FF8FAB] to-[#FFB2C3] text-white shadow-md shadow-pink-200' : 'bg-gray-100 text-gray-400'}`}
              >
                {isGenerating ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                AI 写文案
              </button>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="写点什么吸引大家吧..."
              rows={4}
              className="w-full p-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-[#FFC2D1] placeholder-gray-300 shadow-sm"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-[#FF8FAB] to-[#FFB2C3] text-white py-4 rounded-2xl font-bold shadow-lg shadow-pink-200 active:scale-95 transition-transform text-lg"
        >
          ✨ 上架宝贝
        </button>
      </div>
    </div>
  );
};