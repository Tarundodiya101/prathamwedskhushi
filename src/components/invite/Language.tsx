import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { blessings, couple_, defaultLanguage, events, family, gallery, images, localizeInvitation, notes, translateInvitation, venue, weddingDateLong, weddingDay, type InvitationLanguage } from "@/content/wedding";

const LanguageContext = createContext<InvitationLanguage>(defaultLanguage);

export function InvitationLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<InvitationLanguage>(defaultLanguage);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return (
    <LanguageContext.Provider value={language}>
      <div className="invitation-language" lang={language}>
        <div className="language-switch" role="group" aria-label="Invitation language">
          <button type="button" aria-label="ગુજરાતી" aria-pressed={language === "gu"} onClick={() => setLanguage("gu")}>ગુજ</button>
          <button type="button" aria-label="English" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
        </div>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useInvitation() {
  const language = useContext(LanguageContext);
  const content = useMemo(() => localizeInvitation({ blessings, couple_, events, family, gallery, images, notes, venue, weddingDateLong, weddingDay }, language), [language]);
  return { ...content, language, t: (text: string) => translateInvitation(text, language) };
}
