import React, { useRef, useState } from 'react';
import { X, Save, Type, Palette, Image as ImageIcon, Check, TextIcon, Upload, Loader2 } from 'lucide-react';
import { VideoPreview } from './video-preview';

interface TemplateEditorPanelProps {
    isOpen: boolean;
    onClose: () => void;
    template: any;
    liveProps: Record<string, any>;
    setLiveProps: (props: Record<string, any>) => void;
    onSave: () => void;
    isSaving: boolean;
    videoCode: string | null;
    brandData: any;
    selectedImages: any[];
    handleVideoMetadataLoaded?: (metadata: any) => void;
}

export const TemplateEditorPanel: React.FC<TemplateEditorPanelProps> = ({
    isOpen,
    onClose,
    template,
    liveProps,
    setLiveProps,
    onSave,
    isSaving,
    videoCode,
    brandData,
    selectedImages,
    handleVideoMetadataLoaded
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploadingField, setUploadingField] = useState<string | null>(null);

    if (!template) return null;

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, fieldPath: string, index?: number) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // 5MB Limit
        if (file.size > 5 * 1024 * 1024) {
            alert("File is too large. Max size is 5MB.");
            return;
        }

        const fieldId = index !== undefined ? `${fieldPath}.${index}` : fieldPath;
        setUploadingField(fieldId);

        try {
            const reader = new FileReader();
            const base64Promise = new Promise<string>((resolve) => {
                reader.onloadend = () => resolve(reader.result as string);
                reader.readAsDataURL(file);
            });

            const base64 = await base64Promise;

            const response = await fetch('/api/images/upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: base64, name: file.name }),
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error || "Upload failed");
            }

            const data = await response.json();
            
            if (index !== undefined) {
                const arrayValue = getNestedValue(liveProps, fieldPath) || [];
                const newArr = [...arrayValue];
                newArr[index] = data.url;
                handlePropChange(fieldPath, newArr);
            } else {
                handlePropChange(fieldPath, data.url);
            }
        } catch (error: any) {
            console.error("Upload error:", error);
            alert(`Failed to upload image: ${error.message}`);
        } finally {
            setUploadingField(null);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const schema = template.schema || {};

    const getNestedValue = (obj: any, path: string) => {
        if (!path.includes('.')) return obj[path];
        return path.split('.').reduce((acc, part) => acc && acc[part], obj);
    };

    const handlePropChange = (path: string, value: any) => {
        const newProps = JSON.parse(JSON.stringify(liveProps));
        const parts = path.split('.');
        let current = newProps;
        
        for (let i = 0; i < parts.length - 1; i++) {
            if (!current[parts[i]]) current[parts[i]] = {};
            current = current[parts[i]];
        }
        
        current[parts[parts.length - 1]] = value;
        setLiveProps(newProps);
    };

    const renderFields = (schemaObj: any, prefix = '') => {
        return Object.entries(schemaObj).map(([key, type]) => {
            const fullPath = prefix ? `${prefix}.${key}` : key;
            const value = getNestedValue(liveProps, fullPath);
            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());

            if (typeof type === 'object' && !Array.isArray(type)) {
                return (
                    <div key={fullPath} className="space-y-4">
                        <h3 className="text-sm font-archivo font-medium text-black/50 border-b border-black/10 pb-1">
                            {label}
                        </h3>
                        <div className="space-y-4">
                            {renderFields(type, fullPath)}
                        </div>
                    </div>
                );
            }

            if (Array.isArray(type)) {
                const arrayValue = Array.isArray(value) ? value : [];
                const isImageArray = type[0] === 'image';
                
                return (
                    <div key={fullPath} className="space-y-3">
                        <label className="flex items-center gap-2 text-xs font-medium text-black/60">
                            {isImageArray ? <ImageIcon className="w-3 h-3" /> : <TextIcon className="w-3 h-3" />}
                            {label}
                        </label>
                        <div className="space-y-2">
                            {arrayValue.map((item: any, index: number) => (
                                <div key={`${fullPath}.${index}`} className="flex gap-2">
                                    <input
                                        value={item || ''}
                                        onChange={(e) => {
                                            const newArr = [...arrayValue];
                                            newArr[index] = e.target.value;
                                            handlePropChange(fullPath, newArr);
                                        }}
                                        className="flex-1 bg-[#fbfbfb] border border-black/5 rounded-lg px-4 py-2.5 font-archivo text-black focus:outline-none focus:border-[#C68E17]/20 transition-all font-mono text-sm"
                                        placeholder={isImageArray ? "Image URL" : "Text"}
                                    />
                                    {isImageArray && (
                                        <button
                                            onClick={() => {
                                                const input = fileInputRef.current;
                                                if (input) {
                                                    input.onchange = (e: any) => handleFileUpload(e, fullPath, index);
                                                    input.click();
                                                }
                                            }}
                                            disabled={uploadingField === `${fullPath}.${index}`}
                                            className="px-3 bg-[#fbfbfb] border border-black/10 rounded-lg hover:bg-black/5 transition-all duration-300 disabled:opacity-50"
                                        >
                                            {uploadingField === `${fullPath}.${index}` ? (
                                                <Loader2 className="w-4 h-4 animate-spin text-[#C68E17]" />
                                            ) : (
                                                <Upload className="w-4 h-4 text-black/60" />
                                            )}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            }

            return (
                <div key={fullPath} className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-medium text-black/60">
                        {type === 'text' && <Type className="w-3 h-3" />}
                        {type === 'color' && <Palette className="w-3 h-3" />}
                        {type === 'image' && <ImageIcon className="w-3 h-3" />}
                        {label}
                    </label>

                    {type === 'text' && (
                        <textarea
                            value={value || ''}
                            onChange={(e) => handlePropChange(fullPath, e.target.value)}
                            className="w-full bg-[#fbfbfb] border border-black/5 rounded-lg px-4 py-2.5 text-sm font-archivo text-black placeholder:text-black/20 focus:outline-none focus:border-[#C68E17]/20 transition-all resize-none"
                            rows={1}
                        />
                    )}

                    {type === 'image' && (
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={value || ''}
                                onChange={(e) => handlePropChange(fullPath, e.target.value)}
                                className="flex-1 bg-[#fbfbfb] border border-black/5 rounded-lg px-4 py-2.5 text-sm font-mono text-black focus:outline-none focus:border-[#C68E17]/20 transition-all"
                                placeholder="Image URL"
                            />
                            <button
                                onClick={() => {
                                    const input = fileInputRef.current;
                                    if (input) {
                                        input.onchange = (e: any) => handleFileUpload(e, fullPath);
                                        input.click();
                                    }
                                }}
                                disabled={uploadingField === fullPath}
                                className="px-3 bg-white border border-black/5 rounded-lg hover:bg-black/2 transition-all disabled:opacity-50"
                                title="Upload Image"
                            >
                                {uploadingField === fullPath ? (
                                    <Loader2 className="w-4 h-4 animate-spin text-[#C68E17]" />
                                ) : (
                                    <Upload className="w-4 h-4 text-black/40" />
                                )}
                            </button>
                        </div>
                    )}

                    {type === 'color' && (
                        <div className="flex items-center gap-2">
                            <div className="relative w-10 h-10 rounded-md overflow-hidden border border-black/10 shadow-inner">
                                <input
                                    type="color"
                                    value={value || '#000000'}
                                    onChange={(e) => handlePropChange(fullPath, e.target.value)}
                                    className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] cursor-pointer"
                                />
                            </div>
                            <input
                                type="text"
                                value={value || '#000000'}
                                onChange={(e) => handlePropChange(fullPath, e.target.value)}
                                className="flex-1 bg-[#fbfbfb] border border-black/5 rounded-lg px-4 py-2.5 text-sm font-mono text-black focus:outline-none focus:border-[#C68E17]/20 transition-all"
                            />
                        </div>
                    )}
                </div>
            );
        });
    };

    return (
        <>
            {/* Backdrop for mobile or focusing */}
            {isOpen && (
                <div 
                    className="fixed inset-0 z-[999]"
                    onClick={onClose}
                />
            )}
            
            <div 
                className={`fixed top-3 right-3 bottom-3 w-[440px] bg-white border border-black/5 z-[1000] shadow-xl rounded-xl overflow-hidden transition-transform duration-500 ease-in-out transform ${
                    isOpen ? 'translate-x-0' : 'translate-x-[calc(100%+20px)]'
                }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="px-4 py-4 flex items-center justify-between sticky top-0 z-10">
                        <div className="flex flex-col space-y-1">
                            <h2 className="text-md font-archivo font-medium text-black tracking-tight">Customize Style</h2>
                            <p className="text-xs text-black/50">Customize the template however you want</p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-8 scroll-hidden">
                        {/* Video Stage in Sidebar */}
                        <div className="space-y-4">
                            <div 
                                className="w-full relative rounded-xl overflow-hidden"
                                style={{ 
                                    aspectRatio: `${template.width} / ${template.height}`,
                                    margin: '0 auto'
                                }}
                            >
                                <VideoPreview 
                                    code={template.component_code} 
                                    width={template.width} 
                                    height={template.height}
                                    duration={template.duration}
                                    assets={{
                                        logoUrl: brandData?.logo_url || brandData?.logo,
                                        userImages: selectedImages || []
                                    }}
                                    liveProps={liveProps}
                                    onMetadataLoaded={handleVideoMetadataLoaded}
                                />
                            </div>
                        </div>

                        {renderFields(schema)}
                    </div>

                    {/* Footer */}
                    <div className="p-4 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="py-2 px-4 rounded-lg border border-black/10 font-archivo font-medium text-sm text-black/60 hover:text-black hover:bg-black/2 transition-all text-center"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onSave}
                            disabled={isSaving}
                            className={`py-2 px-4 rounded-lg font-archivo font-medium text-sm text-white hover:bg-[#b07d14] transition-all text-center ${
                                isSaving 
                                ? 'bg-[#C68E17] text-white cursor-not-allowed' 
                                : 'bg-[#C68E17] hover:bg-[#b07d14] text-white'
                            }`}
                        >
                            {isSaving ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                </>
                            ) : (
                                <>
                                    <span>Save Video</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Hidden persistent file input for uploads */}
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
            />
        </>
    );
};
