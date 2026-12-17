import type { ProductSlug } from "./products";

type Guide = {
  navigation: string[];
  heroAlt: string;
  heroCaption: string;
  heroFacts: [string, string][];
  applicationsTitle: string;
  applicationsSub: string;
  applications: { title: string; desc: string; slug: ProductSlug; image: string }[];
  viewBag: string;
  quoteBag: string;
  materialsTitle: string;
  materialsSub: string;
  materialHeaders: string[];
  materialRows: string[][];
  materialNote: string;
  sampleTitle: string;
  sampleSub: string;
  sampleButton: string;
  sampleRequest: string;
  samples: [string, string, string][];
  faqTitle: string;
  faqSub: string;
  faqs: [string, string][];
  quoteTitle: string;
  quoteSub: string;
  quoteChecklist: string[];
  form: {
    specsTitle: string;
    optional: string;
    size: string;
    sizePlaceholder: string;
    weight: string;
    weightOptions: string[];
    printing: string;
    printingOptions: string[];
    deadline: string;
    use: string;
    edit: string;
  };
};

const zh: Guide = {
  navigation: ["按用途选袋", "材质与工艺", "样品参考", "采购常见问题"],
  heroAlt: "棕色手提袋与配套小袋的样式参考",
  heroCaption: "一只袋子，也是你的品牌表达。",
  heroFacts: [["5,000", "个起订"], ["50–120", "gsm 可选克重"], ["LOGO", "尺寸与印刷定制"]],
  applicationsTitle: "先看用途，再选合适的袋子",
  applicationsSub: "装什么、给谁用、想呈现什么感觉？从您的使用场景开始。",
  applications: [
    { title: "商超与日常零售", desc: "有侧襠、宽底的购物袋，适合装多件商品。选型时先确认装载尺寸与重量。", slug: "tui-sieu-thi", image: "/products/tui-sieu-thi.jpg" },
    { title: "服装与品牌门店", desc: "把品牌颜色与 LOGO 带出店门。按服装折叠后的大小选择袋身与提手。", slug: "tui-sieu-thi", image: "/showcase/showcase-01.jpg" },
    { title: "礼盒与节日赠礼", desc: "袋底与礼盒尺寸相配，提拿更整齐。可参考小号礼品袋与覆膜效果。", slug: "tui-mang-di", image: "/products/tui-mang-di.jpg" },
    { title: "展会与活动宣传", desc: "放资料、装赠品，让活动主题清晰可见。按画面选择单色或全彩印刷。", slug: "tui-quang-cao", image: "/products/tui-quang-cao.jpg" },
  ],
  viewBag: "查看袋型与规格",
  quoteBag: "按此用途询价",
  materialsTitle: "材质与印刷，选对比选贵更重要",
  materialsSub: "先了解效果与用途，再与工厂确认具体方案。以下为选型参考。",
  materialHeaders: ["选项", "适合什么需求", "询价时要确认"],
  materialRows: [
    ["普通 PP 无纺布", "日常购物、活动宣传，保留布面质感", "克重、布料颜色、袋底与提手结构"],
    ["覆膜无纺布", "礼品包装与大面积图案，亮面或哑面效果", "覆膜效果、印刷画面与表面处理"],
    ["丝网印刷", "颜色较少、轮廓清晰的 LOGO 与文字", "印几色、单面或双面、图案大小"],
    ["全彩印刷", "多色图案、渐变与图片类设计", "原始设计文件、印刷工艺与打样效果"],
  ],
  materialNote: "gsm 表示每平方米布料的重量，并非袋子的承重。承重还与袋型、提手及缝制方式有关，请按实际装载物确认样品。",
  sampleTitle: "让配色与图案，有个具体的参考",
  sampleSub: "从已有款式中找方向，再换成您的品牌。以下为站内样式与印花参考，实际效果以确认样品为准。",
  sampleButton: "咨询样品与配色",
  sampleRequest: "我想了解布料、配色和样品，请告知可选样品、费用与寄送方式。",
  samples: [
    ["/showcase/showcase-01.jpg", "柔和配色 · 门店包装", "用颜色与简洁文字，呈现轻巧的品牌感。"],
    ["/showcase/showcase-07.jpg", "沉稳色系 · 礼品搭配", "同色系袋身与配套款式，适合作为礼品包装方向。"],
    ["/products/examples/tui-quang-cao-7.jpg", "图案印刷 · 视觉表达", "从线条、文字到品牌图形，先确认画面与袋型的比例。"],
  ],
  faqTitle: "下单前，您可能还想了解",
  faqSub: "把起订量、样品、交期与报价条件先问清楚，定制更省心。",
  faqs: [
    ["定制无纺布袋，最少需要多少个？", "常规款按 5,000 个起订询价。特殊尺寸、布色或印刷工艺可能影响起订量，请将具体需求发给工厂确认。"],
    ["还不知道尺寸与克重，能先询价吗？", "可以。提供所装物品的长、宽、高与大致重量，或发一张参考图片，工厂可以协助选择袋型与规格。gsm 是布料克重，不能直接当作承重指标。"],
    ["下单前可以看效果图或实物样品吗？", "可以咨询设计效果图与布料样品。实物打样的费用、时间及寄送方式需按袋型和印刷要求确认；效果图不能替代实物的颜色与手感。"],
    ["定制报价由哪些因素决定？", "袋型、尺寸、布料克重、布色、印刷颜色、印刷面积、单双面与订购数量都会影响价格。运费、税费及打样费是否包含，也请在确认报价时核对。"],
    ["生产需要多长时间？急单可以做吗？", "站内常规生产参考为 7–14 天，具体排期需在确认设计、样品与订单条件后核定。请提供期望收货日期和目的地，加急与物流时间另行确认。"],
    ["需要准备什么 LOGO 文件？", "优先提供 AI、可编辑 PDF 等矢量文件；只有 PNG 或参考图片也可以先咨询。请同时说明图案尺寸、印刷位置、颜色与单双面要求。"],
  ],
  quoteTitle: "带着这几项需求，询价更准确",
  quoteSub: "不必一次准备齐全。已有 LOGO、参考图片或装载物尺寸，就可以开始沟通。",
  quoteChecklist: ["用途、袋型与预计数量", "尺寸、克重与希望的布色", "LOGO、印刷面数与图案效果", "期望收货日期与配送地区"],
  form: { specsTitle: "补充定制规格", optional: "选填 · 不确定可留空，由工厂协助选型", size: "尺寸（宽 × 高 × 侧宽）", sizePlaceholder: "例：30 × 35 × 12 cm", weight: "布料克重", weightOptions: ["需要推荐", "50–70 gsm", "80 gsm", "100 gsm", "120 gsm"], printing: "印刷需求", printingOptions: ["需要推荐", "单色单面", "单色双面", "多色 / 全彩", "暂不印刷"], deadline: "期望收货日期", use: "使用场景", edit: "返回修改需求" },
};

const en: Guide = {
  navigation: ["Shop by use", "Materials & printing", "Sample inspiration", "Buying questions"],
  heroAlt: "Brown carry bags with a matching small pouch, shown for style inspiration",
  heroCaption: "A little more room for your brand.",
  heroFacts: [["1,000", "pcs starting quantity"], ["50–120", "gsm fabric options"], ["LOGO", "custom sizes & printing"]],
  applicationsTitle: "Start with what your bag will carry",
  applicationsSub: "For everyday shopping, a thoughtful gift or your next event. Find a starting point for your project.",
  applications: [
    { title: "Grocery & retail", desc: "Gusseted shopping bags with a wide base for multiple items. Confirm the size and weight of what goes inside.", slug: "tui-sieu-thi", image: "/products/tui-sieu-thi.jpg" },
    { title: "Fashion & boutiques", desc: "Take your brand beyond the store. Choose dimensions and handles around the size of your folded garments.", slug: "tui-sieu-thi", image: "/showcase/showcase-01.jpg" },
    { title: "Gifts & seasonal boxes", desc: "Match the bag base to your gift box. Explore compact gift bags and laminated finishes.", slug: "tui-mang-di", image: "/products/tui-mang-di.jpg" },
    { title: "Events & promotions", desc: "Carry documents and giveaways with a clear campaign message. Choose printing to suit your artwork.", slug: "tui-quang-cao", image: "/products/tui-quang-cao.jpg" },
  ],
  viewBag: "View bags & specifications",
  quoteBag: "Request a quote for this use",
  materialsTitle: "The right material for the right impression",
  materialsSub: "Compare the look and purpose, then confirm a specification with the factory. This is a starting guide.",
  materialHeaders: ["Option", "Best suited to", "What to confirm"],
  materialRows: [
    ["Standard PP non-woven", "Everyday shopping and promotions with a fabric texture", "Fabric weight, color, base and handle construction"],
    ["Laminated non-woven", "Gift packaging and larger graphics in glossy or matte finishes", "Lamination finish, artwork and surface treatment"],
    ["Screen printing", "Logos and lettering with a small number of solid colors", "Color count, one or two sides, artwork dimensions"],
    ["Full-color printing", "Multicolor artwork, gradients and photographic designs", "Original artwork files, printing process and sample finish"],
  ],
  materialNote: "Gsm measures fabric weight per square meter, not bag load capacity. Handles, bag construction and stitching also matter. Check a sample with your intended contents.",
  sampleTitle: "A starting point for your next design",
  sampleSub: "Explore existing styles and print ideas, then make them your own. These are style references from this site; final appearance is subject to an approved sample.",
  sampleButton: "Ask about samples & colors",
  sampleRequest: "I would like to discuss fabric, colors and samples. Please confirm sample availability, costs and delivery options.",
  samples: [
    ["/showcase/showcase-01.jpg", "Soft colors · Retail packaging", "A simple palette and lettering for a light, contemporary feel."],
    ["/showcase/showcase-07.jpg", "Earth tones · Gift packaging", "Matching colors and complementary styles for a coordinated gift."],
    ["/products/examples/tui-quang-cao-7.jpg", "Printed graphics · Brand expression", "Explore the scale of lines, lettering and graphics on your chosen bag."],
  ],
  faqTitle: "A few things to know before ordering",
  faqSub: "Clarify quantities, samples, lead times and pricing before you commit.",
  faqs: [
    ["What is the minimum order quantity?", "Standard styles are quoted from 1,000 pieces. Custom sizes, fabric colors or printing processes may affect the minimum quantity. Send your specifications for confirmation."],
    ["Can I ask for a quote without knowing the size or gsm?", "Yes. Share the dimensions and approximate weight of your contents, or a reference image. The factory can help with a suitable bag specification. Gsm is fabric weight, not a load rating."],
    ["Can I see a mockup or a physical sample first?", "Ask about design mockups and fabric samples. Physical sample costs, timing and shipping depend on the construction and print. A digital mockup cannot confirm the actual color or feel."],
    ["What determines the final price?", "Bag shape, size, fabric weight and color, print colors and area, printed sides and quantity all affect pricing. Confirm whether shipping, taxes and sampling are included in your quotation."],
    ["How long does production take?", "The site's standard production guide is 7–14 days. A final schedule is confirmed after artwork, samples and order terms are agreed. Share your required arrival date and destination; rush production and transit need separate confirmation."],
    ["Which logo files should I prepare?", "AI or editable PDF vector artwork is preferred. You can also start a discussion with a PNG or reference image. Include print dimensions, placement, colors and the number of printed sides."],
  ],
  quoteTitle: "A better brief makes a better quote",
  quoteSub: "Start with what you have: a logo, a reference image or the dimensions of your contents.",
  quoteChecklist: ["Intended use, bag type and quantity", "Size, fabric weight and preferred color", "Logo, printed sides and desired finish", "Required arrival date and delivery location"],
  form: { specsTitle: "Your custom specifications", optional: "Optional · Leave unsure details blank for advice", size: "Size (width × height × gusset)", sizePlaceholder: "e.g. 30 × 35 × 12 cm", weight: "Fabric weight", weightOptions: ["Please recommend", "50–70 gsm", "80 gsm", "100 gsm", "120 gsm"], printing: "Printing requirements", printingOptions: ["Please recommend", "1 color, 1 side", "1 color, 2 sides", "Multicolor / full color", "No printing"], deadline: "Preferred arrival date", use: "Intended use", edit: "Edit your request" },
};

const vi: Guide = {
  navigation: ["Chọn theo nhu cầu", "Chất liệu & in ấn", "Tham khảo mẫu", "Câu hỏi đặt hàng"],
  heroAlt: "Mẫu túi xách màu nâu cùng túi nhỏ đồng bộ để tham khảo kiểu dáng",
  heroCaption: "Một chiếc túi, thêm dấu ấn thương hiệu.",
  heroFacts: [["1.000", "cái cho đơn tiêu chuẩn"], ["50–120", "gsm định lượng vải"], ["LOGO", "tùy chỉnh kích thước & in"]],
  applicationsTitle: "Chọn chiếc túi từ nhu cầu sử dụng",
  applicationsSub: "Đựng gì, tặng ai, muốn tạo cảm giác thế nào? Bắt đầu từ mục đích của bạn.",
  applications: [
    { title: "Siêu thị & bán lẻ", desc: "Túi có hông và đáy rộng để đựng nhiều sản phẩm. Cần xác nhận kích thước và khối lượng hàng bên trong.", slug: "tui-sieu-thi", image: "/products/tui-sieu-thi.jpg" },
    { title: "Thời trang & cửa hàng", desc: "Đưa màu sắc và logo thương hiệu ra khỏi cửa tiệm. Chọn thân túi và quai theo kích thước quần áo đã gấp.", slug: "tui-sieu-thi", image: "/showcase/showcase-01.jpg" },
    { title: "Quà tặng & hộp lễ Tết", desc: "Chọn đáy túi vừa hộp quà để cầm gọn gàng. Tham khảo túi quà nhỏ và bề mặt cán màng.", slug: "tui-mang-di", image: "/products/tui-mang-di.jpg" },
    { title: "Sự kiện & quảng cáo", desc: "Đựng tài liệu và quà tặng với thông điệp rõ ràng. Chọn in một màu hoặc full màu theo thiết kế.", slug: "tui-quang-cao", image: "/products/tui-quang-cao.jpg" },
  ],
  viewBag: "Xem kiểu túi & quy cách",
  quoteBag: "Báo giá theo nhu cầu này",
  materialsTitle: "Chất liệu phù hợp, dấu ấn trọn vẹn",
  materialsSub: "So sánh hiệu ứng và mục đích, rồi chốt quy cách với xưởng. Nội dung dưới đây là hướng dẫn tham khảo.",
  materialHeaders: ["Lựa chọn", "Nhu cầu phù hợp", "Cần xác nhận khi báo giá"],
  materialRows: [
    ["Vải không dệt PP", "Mua sắm và quảng cáo, giữ cảm giác bề mặt vải", "Định lượng, màu vải, kết cấu đáy và quai"],
    ["Vải không dệt cán màng", "Bao bì quà tặng, họa tiết lớn, bề mặt bóng hoặc mờ", "Hiệu ứng cán màng, thiết kế in và xử lý bề mặt"],
    ["In lụa", "Logo và chữ rõ nét, ít màu đơn sắc", "Số màu, in một hay hai mặt, kích thước hình in"],
    ["In full màu", "Thiết kế nhiều màu, chuyển sắc và hình ảnh", "File gốc, công nghệ in và hiệu ứng mẫu thực tế"],
  ],
  materialNote: "Gsm là khối lượng vải trên mỗi mét vuông, không phải tải trọng túi. Khả năng chịu tải còn tùy vào quai, kết cấu và đường may. Nên thử mẫu với sản phẩm thực tế.",
  sampleTitle: "Tìm cảm hứng cho màu sắc và họa tiết",
  sampleSub: "Tham khảo kiểu dáng và ý tưởng in trên website, rồi đổi thành thương hiệu của bạn. Hiệu ứng cuối cùng theo mẫu đã duyệt.",
  sampleButton: "Tư vấn mẫu & màu vải",
  sampleRequest: "Tôi muốn tìm hiểu chất liệu, màu sắc và mẫu túi. Vui lòng xác nhận mẫu có sẵn, chi phí và cách gửi mẫu.",
  samples: [
    ["/showcase/showcase-01.jpg", "Màu nhẹ · Bao bì cửa hàng", "Màu sắc và chữ đơn giản cho cảm giác nhẹ nhàng, hiện đại."],
    ["/showcase/showcase-07.jpg", "Tông trầm · Đóng gói quà", "Phối màu đồng bộ và nhiều kiểu túi cho bộ quà tặng."],
    ["/products/examples/tui-quang-cao-7.jpg", "Họa tiết in · Dấu ấn thương hiệu", "Xem tỷ lệ đường nét, chữ và đồ họa trên kiểu túi đã chọn."],
  ],
  faqTitle: "Trước khi đặt túi, bạn muốn biết gì?",
  faqSub: "Làm rõ số lượng, mẫu, tiến độ và điều kiện báo giá trước khi đặt hàng.",
  faqs: [
    ["Số lượng đặt tối thiểu là bao nhiêu?", "Mẫu tiêu chuẩn được báo giá từ 1.000 cái. Kích thước riêng, màu vải hoặc công nghệ in có thể ảnh hưởng số lượng tối thiểu. Gửi quy cách để xưởng xác nhận."],
    ["Chưa biết kích thước và định lượng có thể hỏi giá không?", "Có. Gửi kích thước và khối lượng gần đúng của sản phẩm, hoặc ảnh tham khảo để được tư vấn. Gsm là định lượng vải, không phải chỉ số chịu tải của túi."],
    ["Có thể xem maquette hoặc mẫu thật trước không?", "Bạn có thể hỏi về maquette và mẫu vải. Chi phí, thời gian làm mẫu thật và cách gửi mẫu cần xác nhận theo kết cấu và yêu cầu in. Maquette không thay thế màu sắc và cảm giác của mẫu thật."],
    ["Giá túi phụ thuộc vào những yếu tố nào?", "Kiểu túi, kích thước, định lượng và màu vải, số màu và diện tích in, số mặt in cùng số lượng đều ảnh hưởng giá. Cần xác nhận báo giá đã gồm vận chuyển, thuế và phí mẫu hay chưa."],
    ["Sản xuất mất bao lâu, có nhận đơn gấp không?", "Thời gian sản xuất tham khảo trên website là 7–14 ngày. Lịch chính thức được chốt sau khi duyệt thiết kế, mẫu và điều kiện đơn hàng. Hãy gửi ngày cần nhận và nơi giao; đơn gấp và thời gian vận chuyển cần xác nhận riêng."],
    ["Nên chuẩn bị file logo nào?", "Ưu tiên file vector AI hoặc PDF có thể chỉnh sửa. Nếu chỉ có PNG hoặc ảnh tham khảo, bạn vẫn có thể gửi để tư vấn. Cần nêu kích thước, vị trí, màu và số mặt in."],
  ],
  quoteTitle: "Chuẩn bị vài thông tin để báo giá sát hơn",
  quoteSub: "Không cần đủ ngay mọi quy cách. Có logo, ảnh tham khảo hoặc kích thước sản phẩm là có thể bắt đầu.",
  quoteChecklist: ["Mục đích, kiểu túi và số lượng", "Kích thước, định lượng và màu vải", "Logo, số mặt in và hiệu ứng mong muốn", "Ngày cần nhận và địa điểm giao hàng"],
  form: { specsTitle: "Bổ sung quy cách tùy chỉnh", optional: "Không bắt buộc · Chưa rõ có thể để xưởng tư vấn", size: "Kích thước (rộng × cao × hông)", sizePlaceholder: "VD: 30 × 35 × 12 cm", weight: "Định lượng vải", weightOptions: ["Cần tư vấn", "50–70 gsm", "80 gsm", "100 gsm", "120 gsm"], printing: "Yêu cầu in", printingOptions: ["Cần tư vấn", "1 màu, 1 mặt", "1 màu, 2 mặt", "Nhiều màu / full màu", "Không in"], deadline: "Ngày muốn nhận hàng", use: "Mục đích sử dụng", edit: "Chỉnh sửa yêu cầu" },
};

export function getBuyingGuide(lang: string): Guide {
  return lang === "vi" ? vi : lang === "en" ? en : zh;
}

export function quoteLink(lang: string, options: { product?: ProductSlug; use?: string; sample?: boolean } = {}) {
  const query = new URLSearchParams();
  if (options.product) query.set("product", options.product);
  if (options.use) query.set("use", options.use);
  if (options.sample) query.set("request", "sample");
  return `/${lang}/lien-he${query.size ? `?${query.toString()}` : ""}#quote`;
}
