// Mobeen Strike AR — Multi-Language Dictionary (EN, UR, AR, ES)
// Created & Developed by Sardar Mobeen

import type { LanguageCode } from '../types/game';

const DICT: Record<LanguageCode, Record<string, string>> = {
  en: {
    play_now: 'PLAY AR BATTLE',
    multiplayer: 'MULTIPLAYER',
    missions: 'MISSIONS',
    survival: 'DRONE SURVIVAL',
    boss_battles: 'BOSS BATTLES',
    arsenal: 'ARSENAL',
    friends: 'FRIENDS',
    leaderboards: 'LEADERBOARDS',
    profile: 'PROFILE',
    settings: 'SETTINGS',
    compatibility: 'DEVICE CHECK',
    practice: 'PRACTICE RANGE',
    tutorial: 'TUTORIAL',
    fire: 'FIRE',
    reload: 'RELOAD',
    swap: 'SWAP',
    leave: 'EXIT',
    safe_play_title: 'AR Safe Play & Camera Privacy',
    safe_play_body:
      'Play stationary in a clear indoor or safe area. Never run, jump, or point your phone near stairs, traffic, or hazards. Your live camera feed stays strictly on your device for AR gameplay and is never uploaded or recorded. All weapons are 100% fictional virtual energy blasters.',
  },
  ur: {
    play_now: 'اے آر بیٹل کھیلیں',
    multiplayer: 'ملٹی پلیئر',
    missions: 'مشنز',
    survival: 'ڈرون سروائیول',
    boss_battles: 'باس بیٹلز',
    arsenal: 'ہتھیار',
    friends: 'دوست',
    leaderboards: 'لیڈر بورڈ',
    profile: 'پروفائل',
    settings: 'سیٹنگز',
    compatibility: 'ڈیوائس چیک',
    practice: 'پریکٹس رینج',
    tutorial: 'ٹیوٹوریل',
    fire: 'فائر',
    reload: 'ری لوڈ',
    swap: 'تبدیل',
    leave: 'باہر',
    safe_play_title: 'محفوظ اے آر پلے اور کیمرہ پرائیویسی',
    safe_play_body:
      'محفوظ جگہ پر کھڑے ہو کر کھیلیں۔ دوڑنے یا چھلانگ لگانے سے گریز کریں۔ آپ کا کیمرہ صرف آپ کے فون پر اے آر گیم کے لیے استعمال ہوتا ہے اور کہیں اپلوڈ نہیں ہوتا۔',
  },
  ar: {
    play_now: 'ابدأ معركة AR',
    multiplayer: 'متعدد اللاعبين',
    missions: 'المهام',
    survival: 'بقاء الدرونز',
    boss_battles: 'معارك الزعماء',
    arsenal: 'الترسانة',
    friends: 'الأصدقاء',
    leaderboards: 'المتصدرين',
    profile: 'الملف الشخصي',
    settings: 'الإعدادات',
    compatibility: 'فحص الجهاز',
    practice: 'ساحة التدريب',
    tutorial: 'التعليمات',
    fire: 'إطلاق',
    reload: 'إعادة شحن',
    swap: 'تبديل',
    leave: 'خروج',
    safe_play_title: 'اللعب الآمن وخصوصية الكاميرا',
    safe_play_body:
      'العب في مكان آمن دون الركض أو القفز. بث الكاميرا يبقى على جهازك فقط لتجربة الواقع المعزز ولا يتم تسجيله أو رفعه أبداً.',
  },
  es: {
    play_now: 'JUGAR ARENA AR',
    multiplayer: 'MULTIJUGADOR',
    missions: 'MISIONES',
    survival: 'SUPERVIVENCIA',
    boss_battles: 'JEFES DRON',
    arsenal: 'ARSENAL',
    friends: 'AMIGOS',
    leaderboards: 'RANKING',
    profile: 'PERFIL',
    settings: 'AJUSTES',
    compatibility: 'COMPATIBILIDAD',
    practice: 'PRÁCTICA',
    tutorial: 'TUTORIAL',
    fire: 'DISPARAR',
    reload: 'RECARGAR',
    swap: 'CAMBIAR',
    leave: 'SALIR',
    safe_play_title: 'Juego Seguro AR y Privacidad',
    safe_play_body:
      'Juega en un espacio despejado y sin correr. La cámara se usa únicamente en tu dispositivo para el juego AR y nunca se graba ni se sube.',
  },
};

export function t(lang: LanguageCode, key: string): string {
  return DICT[lang]?.[key] || DICT.en[key] || key;
}
