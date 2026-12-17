// ============================================================
// THÔNG TIN LIÊN HỆ — SỬA TẠI ĐÂY (thay số điện thoại thật)
// ============================================================
export const site = {
  name: "URBANE CARRY",
  legalName: "Xưởng Sản Xuất Túi Vải Không Dệt URBANE CARRY",
  tagline: "Sản xuất túi vải không dệt in logo giá xưởng",
  domain: "https://www.nanfupack.cn",
  phone: "0909 123 456",
  phoneRaw: "0909123456",
  zaloUrl: "https://zalo.me/0909123456",
  whatsappUrl: "https://wa.me/84909123456",
  email: "baogia@urbanecarry.vn",
  address: "123 Quốc lộ 1A, P. Bình Hưng Hòa, Q. Bình Tân, TP. Hồ Chí Minh",
  workingHours: "Thứ 2 – Thứ 7: 8:00 – 17:30",
  beianName: "南福包装官网", // 备案时填的“网站名称”，中文页 <title> 必须包含它，否则备案核查不通过
  icp: "", // ICP 备案号，如 "粤ICP备2026000000号-1"；留空则页脚不显示
  psb: "", // 公安备案号，如 "粤公网安备44030000000000号"
  psbCode: "", // 公安备案号里的纯数字部分，用于跳转链接
} as const;

export type Contact = {
  brand: string;
  legalName: string;
  phone: string;
  phoneRaw: string;
  contactPerson: string;
  contactLabel?: string;
  chat: "zalo" | "wechat";
  chatUrl: string;
  wechatId: string;
  whatsappUrl: string;
  email: string;
  address: string;
  locality: string;
  country: string;
  workingHours: string;
  advertisingSales?: {
    department: string;
    name: string;
    phone: string;
    phoneRaw: string;
  };
};

const vnContact: Contact = {
  brand: site.name,
  legalName: site.legalName,
  phone: site.phone,
  phoneRaw: site.phoneRaw,
  contactPerson: "",
  chat: "zalo",
  chatUrl: site.zaloUrl,
  wechatId: "",
  whatsappUrl: site.whatsappUrl,
  email: site.email,
  address: site.address,
  locality: "Ho Chi Minh City",
  country: "VN",
  workingHours: site.workingHours,
};

const cnContact: Contact = {
  brand: "南福包装",
  legalName: "温州南福包装新材料科技有限公司",
  phone: "135 8752 1013",
  phoneRaw: "13587521013",
  contactPerson: "曹经理",
  contactLabel: "电话/微信同号·销售部：曹经理",
  chat: "wechat",
  chatUrl: "",
  wechatId: "13587521013",
  whatsappUrl: "",
  email: "",
  address: "浙江省温州市瑞安市陶山镇陶山工业区陶马中路355号",
  locality: "瑞安市",
  country: "CN",
  workingHours: "周一至周六 8:00–17:30",
  advertisingSales: {
    department: "销售部",
    name: "曹经理",
    phone: "135 8752 1013",
    phoneRaw: "13587521013",
  },
};

export function contactFor(lang: string): Contact {
  return lang === "zh" ? cnContact : vnContact;
}

export function titleBrand(lang: string): string {
  return lang === "zh" && site.beianName ? site.beianName : site.name;
}
