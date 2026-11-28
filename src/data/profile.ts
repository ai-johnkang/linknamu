export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatarUrl: string; // public/ 아래 경로 (예: "/avatar.jpg")
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 나중에 실제 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "홍길동",
  bio: "서해번쩍 동해번쩍",
  avatarUrl: "/avatar-placeholder.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "blog", title: "Blog", url: "https://example.com/" },
  ],
};
