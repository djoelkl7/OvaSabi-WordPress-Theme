import QRCode from 'qrcode';
import { ProfileData } from '../data/profileData';

/**
 * Builds a standard vCard (version 3.0) string for contact card interchange.
 */
export function generateVCardString(profile: ProfileData): string {
  const nameParts = profile.fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${profile.fullName}`,
    `N:${lastName};${firstName};;;`,
    `TITLE:${profile.roles.join(' · ')}`,
    `TEL;TYPE=CELL,VOICE:${profile.phone}`,
    `EMAIL;TYPE=INTERNET,PREF:${profile.email}`,
    `ADR;TYPE=WORK:;;${profile.location};;;`,
    `URL:${profile.socials.github || 'https://github.com'}`,
    `NOTE:${profile.bioSummary || profile.bioLong.slice(0, 160)}`,
    'END:VCARD',
  ].join('\r\n');
}

/**
 * Generates a high-resolution QR code data URL from vCard text.
 */
export async function generateVCardQRCode(
  profile: ProfileData,
  darkColor: string = '#0f172a'
): Promise<string> {
  const vcard = generateVCardString(profile);
  return QRCode.toDataURL(vcard, {
    width: 280,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: darkColor,
      light: '#ffffff',
    },
  });
}

/**
 * Triggers a direct browser file download of the .vcf card.
 */
export function downloadVCF(profile: ProfileData): void {
  const vcard = generateVCardString(profile);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const filename = `${profile.fullName.replace(/[^a-zA-Z0-9_-]/g, '_')}_Contact.vcf`;

  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
