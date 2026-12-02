import type {
  CurrencyOption,
  ProcessingOption,
  StoreSettingsLabels,
  StoreSettingsValues
} from "../store-settings";

interface Content {
  readonly values: StoreSettingsValues;
  readonly draft: StoreSettingsValues;
  readonly currencies: readonly CurrencyOption[];
  readonly processingOptions: readonly ProcessingOption[];
  readonly labels: StoreSettingsLabels;
}

export const content: Record<"en" | "zh", Content> = {
  en: {
    values: {
      name: "Kiln & Clay Studio",
      email: "hello@kilnandclay.shop",
      address: "48 Potters Row\nAsheville, NC 28801\nUnited States",
      currency: "USD",
      taxInclusive: false,
      zones: [
        { id: "local", name: "Local pickup and delivery", price: "4.00", estimate: "1 to 2 days" },
        { id: "domestic", name: "United States", price: "12.50", estimate: "3 to 6 days" },
        { id: "intl", name: "International", price: "34.00", estimate: "8 to 14 days" }
      ],
      processing: "2-3",
      notifications: [
        { id: "order", label: "New order", description: "Email me each time someone checks out.", enabled: true },
        { id: "stock", label: "Low stock", description: "Tell me when a piece is down to its last two.", enabled: true },
        { id: "refund", label: "Refund requests", description: "Get a message when a customer asks for a refund.", enabled: false },
        { id: "review", label: "New reviews", description: "A weekly note with the reviews left on your pieces.", enabled: false }
      ]
    },
    draft: {
      name: "",
      email: "hello@kilnandclay",
      address: "48 Potters Row\nAsheville, NC 28801\nUnited States",
      currency: "USD",
      taxInclusive: false,
      zones: [
        { id: "local", name: "Local pickup and delivery", price: "4.00", estimate: "1 to 2 days" },
        { id: "domestic", name: "United States", price: "twelve", estimate: "3 to 6 days" },
        { id: "intl", name: "International", price: "34.00", estimate: "8 to 14 days" }
      ],
      processing: "2-3",
      notifications: [
        { id: "order", label: "New order", description: "Email me each time someone checks out.", enabled: true },
        { id: "stock", label: "Low stock", description: "Tell me when a piece is down to its last two.", enabled: true },
        { id: "refund", label: "Refund requests", description: "Get a message when a customer asks for a refund.", enabled: false },
        { id: "review", label: "New reviews", description: "A weekly note with the reviews left on your pieces.", enabled: false }
      ]
    },
    currencies: [
      { code: "USD", label: "US dollar" },
      { code: "EUR", label: "Euro" },
      { code: "GBP", label: "British pound" },
      { code: "CAD", label: "Canadian dollar" },
      { code: "AUD", label: "Australian dollar" },
      { code: "JPY", label: "Japanese yen" }
    ],
    processingOptions: [
      { value: "1", label: "Ships next day", description: "For pieces you keep in stock." },
      { value: "2-3", label: "Ships in 2 to 3 days", description: "Time to wrap each piece carefully." },
      { value: "7", label: "Made to order, about a week", description: "Fired and glazed after the order comes in." }
    ],
    labels: {
      title: "Settings",
      storeTitle: "Store details",
      storeDescription: "Shown on receipts and in emails to your customers.",
      name: "Store name",
      email: "Contact email",
      emailHelp: "Customers reply to this address.",
      address: "Store address",
      currencyTitle: "Currency and tax",
      currencyDescription: "How prices are shown in your shop.",
      currency: "Currency",
      taxInclusive: "Prices include tax",
      taxInclusiveHelp: "Customers see one price, and tax is already part of it.",
      shippingTitle: "Shipping",
      shippingDescription: "Set a flat price and a delivery estimate for each zone.",
      zonePrice: "Shipping price",
      zoneEstimate: "Delivery time",
      processing: "Time to pack an order",
      notificationsTitle: "Order notifications",
      notificationsDescription: "Choose what lands in your inbox.",
      required: "This field is required.",
      emailInvalid: "Enter an email like name@shop.com.",
      priceInvalid: "Enter a price such as 12.50.",
      unsaved: "You have unsaved changes",
      discard: "Discard",
      save: "Save changes",
      saving: "Saving",
      saveFailedTitle: (count) => `Not saved, ${count} ${count === 1 ? "field needs" : "fields need"} fixing.`,
      saveFailedDescription: "Check the highlighted fields."
    }
  },
  zh: {
    values: {
      name: "窑火陶舍",
      email: "hello@yaohuo.shop",
      address: "景德镇市珠山区陶溪川路 48 号\n江西省 333000",
      currency: "CNY",
      taxInclusive: true,
      zones: [
        { id: "local", name: "同城配送", price: "6.00", estimate: "1 到 2 天" },
        { id: "domestic", name: "国内其他地区", price: "12.00", estimate: "3 到 5 天" },
        { id: "intl", name: "港澳台及海外", price: "68.00", estimate: "8 到 15 天" }
      ],
      processing: "2-3",
      notifications: [
        { id: "order", label: "新订单", description: "有人下单时发邮件给我。", enabled: true },
        { id: "stock", label: "库存不足", description: "某款只剩最后两件时提醒我。", enabled: true },
        { id: "refund", label: "退款申请", description: "顾客申请退款时通知我。", enabled: false },
        { id: "review", label: "新评价", description: "每周汇总一次顾客留下的评价。", enabled: false }
      ]
    },
    draft: {
      name: "",
      email: "hello@yaohuo",
      address: "景德镇市珠山区陶溪川路 48 号\n江西省 333000",
      currency: "CNY",
      taxInclusive: true,
      zones: [
        { id: "local", name: "同城配送", price: "6.00", estimate: "1 到 2 天" },
        { id: "domestic", name: "国内其他地区", price: "十二", estimate: "3 到 5 天" },
        { id: "intl", name: "港澳台及海外", price: "68.00", estimate: "8 到 15 天" }
      ],
      processing: "2-3",
      notifications: [
        { id: "order", label: "新订单", description: "有人下单时发邮件给我。", enabled: true },
        { id: "stock", label: "库存不足", description: "某款只剩最后两件时提醒我。", enabled: true },
        { id: "refund", label: "退款申请", description: "顾客申请退款时通知我。", enabled: false },
        { id: "review", label: "新评价", description: "每周汇总一次顾客留下的评价。", enabled: false }
      ]
    },
    currencies: [
      { code: "CNY", label: "人民币" },
      { code: "USD", label: "美元" },
      { code: "EUR", label: "欧元" },
      { code: "HKD", label: "港元" },
      { code: "JPY", label: "日元" },
      { code: "GBP", label: "英镑" }
    ],
    processingOptions: [
      { value: "1", label: "次日发货", description: "适合有现货的款式。" },
      { value: "2-3", label: "2 到 3 天发货", description: "留出时间仔细包好每一件。" },
      { value: "7", label: "接单定制，约一周", description: "下单后再上釉烧制。" }
    ],
    labels: {
      title: "设置",
      storeTitle: "店铺资料",
      storeDescription: "会显示在订单凭证和发给顾客的邮件里。",
      name: "店铺名称",
      email: "联系邮箱",
      emailHelp: "顾客会回复到这个邮箱。",
      address: "店铺地址",
      currencyTitle: "币种与税费",
      currencyDescription: "决定店里价格怎么显示。",
      currency: "币种",
      taxInclusive: "价格已含税",
      taxInclusiveHelp: "顾客看到的就是最终价格，税已经算在里面。",
      shippingTitle: "配送",
      shippingDescription: "给每个区域设一个固定运费和送达时间。",
      zonePrice: "运费",
      zoneEstimate: "送达时间",
      processing: "打包备货时间",
      notificationsTitle: "订单通知",
      notificationsDescription: "选择哪些消息发到你的邮箱。",
      required: "请填写这一项。",
      emailInvalid: "请输入正确的邮箱，如 name@shop.com。",
      priceInvalid: "请输入金额，如 12.50。",
      unsaved: "有改动还没保存",
      discard: "放弃改动",
      save: "保存",
      saving: "保存中",
      saveFailedTitle: (count) => `没有保存，${count} 项需要修改。`,
      saveFailedDescription: "请检查标红的项目。"
    }
  }
};
