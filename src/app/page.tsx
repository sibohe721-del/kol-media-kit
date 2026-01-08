"use client";
import { useState, useRef } from "react";
import { UserCircle, Download } from "lucide-react";
import html2canvas from "html2canvas";

export default function Home() {
  // 基本信息（默认数据：虚构的时尚博主）
  const [avatar, setAvatar] = useState("https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face");
  const [nickname, setNickname] = useState("时尚小仙女");
  const [location, setLocation] = useState("上海");
  const [platform, setPlatform] = useState("RED NOTE");
  // 核心数据
  const [follower, setFollower] = useState("128.5万");
  const [likes, setLikes] = useState("520万");
  const [femalePercent, setFemalePercent] = useState(75);
  // 服务报价
  const [picPrice, setPicPrice] = useState("8000");
  const [videoPrice, setVideoPrice] = useState("15000");
  // 标签
  const [tags, setTags] = useState("美妆,生活,穿搭");

  // 头像预览（编辑区）
  const avatarContent = avatar ? (
    <img className="w-20 h-20 rounded-full border object-cover" src={avatar} alt="avatar" />
  ) : (
    <div 
      className="w-20 h-20 rounded-full flex items-center justify-center"
      style={{ backgroundColor: '#e5e7eb', color: '#9ca3af' }}
    >
      <UserCircle size={60} />
    </div>
  );

  // 头像预览（卡片区）
  const cardAvatarContent = avatar ? (
    <img className="w-full h-full object-cover object-center" src={avatar} alt="avatar" />
  ) : (
    <div 
      className="w-full h-full flex items-center justify-center"
      style={{ backgroundColor: '#e5e7eb', color: '#9ca3af' }}
    >
      <UserCircle size={80} />
    </div>
  );

  // 导出卡片ref
  const cardRef = useRef<HTMLDivElement>(null);
  // 文件输入ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 解析数字和单位
  const parseNumber = (value: string) => {
    if (!value || value === "-") return { num: "-", unit: "" };
    const match = value.match(/^(\d+[\d.]*)(.*)$/);
    if (match) {
      return { num: match[1], unit: match[2] || "" };
    }
    return { num: value, unit: "" };
  };

  // 格式化平台名称：英文转大写，中文保持不变
  const formatPlatformName = (value: string) => {
    if (!value) return "";
    // 将字符串按中文字符分割，英文部分转大写，中文部分保持原样
    return value.split('').map(char => {
      // 判断是否为中文字符（包括中文标点）
      if (/[^\x00-\xff]/.test(char)) {
        return char; // 中文字符保持不变
      } else {
        return char.toUpperCase(); // 英文转大写
      }
    }).join('');
  };

  // 解析标签：支持逗号、空格、顿号分隔，最多10个
  const parseTags = (value: string) => {
    if (!value) return [];
    // 按逗号、空格、顿号分割
    const tags = value.split(/[，,\s、]+/)
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0)
      .slice(0, 10); // 最多10个
    return tags;
  };

  // 莫兰迪色系标签颜色
  const tagColors = [
    { bg: '#E8D5C4', text: '#8B6F47' }, // 淡棕
    { bg: '#D4C5BB', text: '#6B5B52' }, // 灰棕
    { bg: '#C9B8A8', text: '#5A4A3A' }, // 米灰
    { bg: '#E0D4C8', text: '#7A6B5F' }, // 浅灰棕
  ];

  // 处理图片上传
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 检查文件类型
    if (!file.type.startsWith('image/')) {
      alert('请选择图片文件');
      return;
    }

    // 使用 FileReader 转换为 Base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setAvatar(base64String);
    };
    reader.onerror = () => {
      alert('图片读取失败，请重试');
    };
    reader.readAsDataURL(file);
  };

  // 下载图片方法
  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, { 
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
      });
      const link = document.createElement("a");
      link.download = `${nickname || "KOL报价单"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      console.error("导出失败:", error);
      alert("导出失败，请稍后重试");
    }
  };

  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-zinc-50 relative">
      {/* 绝对定位的装饰性光斑 */}
      <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 rounded-full" style={{background:`radial-gradient(circle at center, rgba(255,182,193,0.4), transparent 70%)`, filter:'blur(120px)'}}/>

      {/* 右上角导出按钮 */}
      <button
        onClick={handleDownload}
        className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl text-white font-bold shadow-lg hover:opacity-90 transition-all text-sm md:text-base"
        style={{ background: 'linear-gradient(to right, #FE619B, #9F6EED)' }}
      >
        <Download size={18} /> 生成报价单
      </button>
      
      {/* 左侧编辑区 */}
      <section className="w-full md:w-1/2 p-4 md:p-8 flex flex-col gap-6 md:gap-10 bg-white md:border-r border-b md:border-b-0 min-h-0 md:min-h-screen">
        {/* 基本信息 */}
        <div>
          <h2 className="font-bold text-base text-zinc-600 mb-4">基本信息</h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
            {avatarContent}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="border rounded px-3 py-2 bg-zinc-100 hover:bg-zinc-200 focus:outline focus:outline-blue-200 text-sm md:text-base text-center transition-colors cursor-pointer"
              >
                上传头像
              </button>
              <input
                type="text"
                placeholder="或输入图片URL"
                className="border rounded px-3 py-2 w-full sm:w-44 bg-zinc-100 focus:outline focus:outline-blue-200 text-sm md:text-base"
                value={avatar.startsWith('data:') ? '' : avatar}
                onChange={e => setAvatar(e.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="昵称"
              className="border rounded px-3 py-2 bg-zinc-100 text-sm md:text-base"
              value={nickname}
              onChange={e => setNickname(e.target.value)}
            />
            <input
              type="text"
              placeholder="定位，如上海"
              className="border rounded px-3 py-2 bg-zinc-100 text-sm md:text-base"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
            <input
              type="text"
              placeholder="例如：RED NOTE / 抖音"
              className="border rounded px-3 py-2 bg-zinc-100 md:col-span-2 text-sm md:text-base"
              value={platform}
              onChange={e => setPlatform(e.target.value)}
            />
          </div>
        </div>
        {/* 核心数据 */}
        <div>
          <h2 className="font-bold text-base text-zinc-600 mb-4">核心数据</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <input
              type="text"
              placeholder="粉丝数"
              className="border rounded px-3 py-2 bg-zinc-100 text-sm md:text-base"
              value={follower}
              onChange={e => setFollower(e.target.value)}
            />
            <input
              type="text"
              placeholder="点赞收藏数"
              className="border rounded px-3 py-2 bg-zinc-100 text-sm md:text-base"
              value={likes}
              onChange={e => setLikes(e.target.value)}
            />
          </div>
          {/* 粉丝画像 */}
          <div>
            <h3 className="font-medium text-sm text-zinc-500 mb-2">粉丝画像</h3>
            <div className="flex items-end gap-2">
              <div className="flex-1 relative">
                <label className="block text-xs text-zinc-500 mb-1">女性占比</label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="border rounded px-3 py-2 bg-zinc-100 text-sm md:text-base w-full pr-8"
                    value={femalePercent}
                    onChange={(e) => {
                      const value = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
                      setFemalePercent(value);
                    }}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500 pointer-events-none">%</span>
                </div>
              </div>
              <span className="text-2xl text-zinc-400 mb-2">+</span>
              <div className="flex-1 relative">
                <label className="block text-xs text-zinc-500 mb-1">男性占比</label>
                <div className="relative">
                  <input
                    type="number"
                    readOnly
                    className="border rounded px-3 py-2 bg-zinc-200 text-sm md:text-base w-full pr-8 cursor-not-allowed"
                    value={100 - femalePercent}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500 pointer-events-none">%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 标签 */}
        <div>
          <h2 className="font-bold text-base text-zinc-600 mb-4">标签</h2>
          <input
            type="text"
            placeholder="例如：美妆，护肤，OOTD，探店（用逗号或空格分隔）"
            className="border rounded px-3 py-2 bg-zinc-100 w-full text-sm md:text-base"
            value={tags}
            onChange={e => setTags(e.target.value)}
          />
        </div>
        {/* 服务报价 */}
        <div>
          <h2 className="font-bold text-base text-zinc-600 mb-4">服务报价</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="图文笔记价格 (元)"
              className="border rounded px-3 py-2 bg-zinc-100 text-sm md:text-base"
              value={picPrice}
              onChange={e => setPicPrice(e.target.value)}
            />
            <input
              type="text"
              placeholder="视频笔记价格 (元)"
              className="border rounded px-3 py-2 bg-zinc-100 text-sm md:text-base"
              value={videoPrice}
              onChange={e => setVideoPrice(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 右侧预览区 */}
      <section className="flex-1 flex flex-col items-center justify-center py-10 md:py-0 md:min-h-screen" style={{ background: 'linear-gradient(180deg, #FDFBF7 0%, #FFF5F5 100%)' }}>
        <div 
          ref={cardRef} 
          className="w-full max-w-sm mx-4 md:mx-0 rounded-3xl px-10 pt-14 pb-12 shadow-2xl relative overflow-hidden min-h-[620px]"
          style={{ 
            background: 'linear-gradient(180deg, rgba(253,251,247,0.8) 0%, rgba(255,245,245,0.8) 100%)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            border: '1px solid rgba(0,0,0,0.04)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.08)'
          }}
        >
          {/* 角落超大光斑 */}
          <div className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full" style={{background:`radial-gradient(circle at center, rgba(255,210,247,0.35), transparent 70%)`, filter:'blur(100px)'}} />

          <div className="flex flex-col items-center">
            {/* 头像 */}
            <div 
              className="w-28 h-28 rounded-full border-4 shadow-lg mb-6 overflow-hidden flex items-center justify-center flex-shrink-0"
              style={{ 
                borderColor: '#ffffff',
                backgroundColor: '#fafafa'
              }}
            >
              {cardAvatarContent}
            </div>
            {/* 平台名称/昵称/定位 */}
            <div className="flex flex-col items-center gap-2 mb-8">
              {platform && (
                <span 
                  className="text-xs tracking-widest uppercase"
                  style={{ color: '#6b7280' }}
                >
                  {formatPlatformName(platform)}
                </span>
              )}
              <span className="font-serif font-bold text-3xl" style={{ color: '#2d2d2d', letterSpacing: '-0.5px' }}>{nickname || "昵称"}</span>
              <span className="text-sm" style={{ color: '#8b8b8b' }}>{location || "城市/地区"}</span>
            </div>
            {/* 标签 */}
            {tags && parseTags(tags).length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-10">
                {parseTags(tags).map((tag, idx, array) => (
                  <span key={idx} className="inline-flex items-center">
                    <span 
                      className="text-xs font-semibold"
                      style={{ color: '#C4A484' }}
                    >
                      {tag}
                    </span>
                    {idx < array.length - 1 && (
                      <span 
                        className="mx-1 text-[8px] leading-none"
                        style={{ color: '#C4A484', opacity: 0.4 }}
                      >
                        •
                      </span>
                    )}
                  </span>
                ))}
              </div>
            )}
            {/* 数据区块 */}
            <div 
              className="w-full rounded-2xl px-8 py-6 mb-10"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.65)' }}
            >
              {/* 第一行：粉丝数 */}
              <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: 'rgba(0, 0, 0, 0.05)' }}>
                <span className="text-sm" style={{ color: '#a1a1aa' }}>粉丝总数</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-bold" style={{ color: '#111827' }}>
                    {parseNumber(follower).num}
                  </span>
                  {parseNumber(follower).unit && (
                    <span className="text-lg font-semibold" style={{ color: '#111827' }}>
                      {parseNumber(follower).unit}
                    </span>
                  )}
                </div>
              </div>
              
              {/* 第二行：获赞收藏 */}
              <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: 'rgba(0, 0, 0, 0.05)' }}>
                <span className="text-sm" style={{ color: '#a1a1aa' }}>获赞收藏</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-bold" style={{ color: '#111827' }}>
                    {parseNumber(likes).num}
                  </span>
                  {parseNumber(likes).unit && (
                    <span className="text-lg font-semibold" style={{ color: '#111827' }}>
                      {parseNumber(likes).unit}
                    </span>
                  )}
                </div>
              </div>
              
              {/* 第三行：粉丝画像 */}
              <div className="py-3">
                <span className="text-sm block mb-3" style={{ color: '#a1a1aa' }}>粉丝画像</span>
                <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
                  <div className="flex h-full">
                    {(() => {
                      const malePercent = 100 - femalePercent;
                      return (
                        <>
                          {femalePercent > 0 && (
                            <div 
                              className="h-full"
                              style={{ 
                                width: `${femalePercent}%`,
                                backgroundColor: '#ef4444'
                              }}
                            />
                          )}
                          {malePercent > 0 && (
                            <div 
                              className="h-full"
                              style={{ 
                                width: `${malePercent}%`,
                                backgroundColor: '#3b82f6'
                              }}
                            />
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>
                <div className="flex justify-between mt-2 text-xs" style={{ color: '#9ca3af' }}>
                  <span>女 {femalePercent}%</span>
                  <span>男 {100 - femalePercent}%</span>
                </div>
              </div>
            </div>
            {/* 报价区块 */}
            <div 
              className="w-full rounded-3xl p-8 text-white flex flex-col gap-4 mb-8 border border-white/20 backdrop-blur-md"
              style={{ 
                background: 'linear-gradient(135deg, rgba(254,97,155,0.9) 0%, rgba(159,110,237,0.9) 100%)',
                boxShadow: '0 4px 30px rgba(159,110,237,0.25)'
              }}
            >
              <div className="flex items-center justify-between text-base">
                <span className="font-medium">图文报价</span>
                <b className="text-2xl font-bold">{picPrice ? `￥${picPrice}` : '待洽谈'}</b>
              </div>
              <div className="flex items-center justify-between text-base">
                <span className="font-medium">视频报价</span>
                <b className="text-2xl font-bold">{videoPrice ? `￥${videoPrice}` : '待洽谈'}</b>
              </div>
            </div>
            {/* 水印 */}
            <div className="mt-6 pt-4 border-t" style={{ borderColor: 'rgba(0, 0, 0, 0.05)' }}>
              <p className="text-center text-[10px] md:text-xs" style={{ color: '#cbd5e1', opacity: 0.6 }}>
                Made with KOL-Kit (免费生成)
              </p>
            </div>
          </div>
        </div>
      </section>
      </main>
  );
}
