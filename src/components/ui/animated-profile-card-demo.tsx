import { IdentityCardBody, RevealCardContainer } from "@/components/ui/animated-profile-card";
import { Globe, MessageCircle } from "lucide-react";

const profile = {
  avatarUrl: "",
  avatarText: "SV",
  fullName: "Sahejveer",
  place: "From Hassaan Obviouslyy",
  about:
    "Krezy insaan ho bhaiii mahaul wavyy hojata tumhare sathh puraa, happy birthdayy gay rights activist",
  socials: [
    {
      id: "gh",
      url: "https://youtu.be/dQw4w9WgXcQ?si=zkcjyZ44agWocUqj",
      label: "GitHub",
      icon: <Globe className="h-5 w-5" />,
    },
    {
      id: "tw",
      url: "https://youtu.be/dQw4w9WgXcQ?si=zkcjyZ44agWocUqj",
      label: "Twitter",
      icon: <MessageCircle className="h-5 w-5" />,
    },
  ],
};

export default function ProfileCardDemo() {
  return (
    <div className="flex w-full items-center justify-center bg-background p-6">
      <RevealCardContainer
        accent="#4F46E5"
        textOnAccent="#EAEAEA"
        mutedOnAccent="#A1A1AA"
        base={<IdentityCardBody {...profile} scheme="plain" displayAvatar={false} />}
        overlay={
          <IdentityCardBody
            {...profile}
            scheme="accented"
            displayAvatar={true}
            cardCss={{ backgroundColor: "var(--accent-color)" }}
          />
        }
      />
    </div>
  );
}
