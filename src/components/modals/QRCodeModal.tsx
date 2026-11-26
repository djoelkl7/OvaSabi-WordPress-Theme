import React, { useState, useEffect } from 'react';
import { X, QrCode, Download, Copy, Check, Smartphone, User, Mail, Phone, MapPin } from 'lucide-react';
import { ProfileData, colorThemes } from '../../data/profileData';
import { generateVCardQRCode, downloadVCF, generateVCardString } from '../../utils/vcard';

interface QRCodeModalProps {
  isOpen: boolean;
  profile: ProfileData;
  themeColor: string;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({
  isOpen,
  profile,
  themeColor,
  onClose,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  const activeColor = colorThemes.find(c => c.id === themeColor)?.primary || '#10b981';

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);

    generateVCardQRCode(profile, '#0f172a')
      .then((url) => {
        setQrDataUrl(url);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to generate QR Code', err);
        setLoading(false);
      });
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleCopy = () => {
    const vcard = generateVCardString(profile);
    navigator.clipboard.writeText(vcard);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 text-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close QR modal"
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="mb-4">
          <div
            className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center text-white shadow-md"
            style={{ backgroundColor: activeColor }}
          >
            <QrCode className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            vCard Contact QR Code
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Scan with your phone camera or download the electronic business card (<span className="font-mono">.vcf</span>).
          </p>
        </div>

        {/* QR Code Container */}
        <div className="p-4 bg-white rounded-2xl border-2 border-slate-200 dark:border-slate-700 shadow-inner inline-block my-2">
          {loading ? (
            <div className="w-60 h-60 flex items-center justify-center text-slate-400 text-xs font-medium">
              Generating QR Code...
            </div>
          ) : qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`vCard QR Code for ${profile.fullName}`}
              className="w-60 h-60 object-contain mx-auto rounded-lg"
            />
          ) : (
            <div className="w-60 h-60 flex items-center justify-center text-rose-500 text-xs">
              Error generating QR code.
            </div>
          )}
        </div>

        {/* Instruction Badge */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 mt-3 mb-5">
          <Smartphone className="w-4 h-4 text-emerald-500" />
          <span>Point camera to automatically save to Contacts</span>
        </div>

        {/* Contact Info Summary Box */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-left text-xs space-y-1.5 mb-6">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>{profile.fullName}</span>
            <span className="text-[11px] font-normal text-slate-500">({profile.roles[0]})</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Phone className="w-3.5 h-3.5 text-slate-400" />
            <span>{profile.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate">{profile.email}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => downloadVCF(profile)}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white shadow-md transition-opacity hover:opacity-90"
            style={{ backgroundColor: activeColor }}
          >
            <Download className="w-4 h-4" />
            <span>Download .VCF</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Data</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
