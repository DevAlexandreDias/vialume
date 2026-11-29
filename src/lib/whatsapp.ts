import { empresa } from "@/content/site";

export const MENSAGEM_PADRAO =
  "Olá, ViaLume! Conheci os serviços pelo site e gostaria de mais informações sobre o atendimento.";

/** Link wa.me com mensagem pré-preenchida. */
export function linkWhatsapp(mensagem: string = MENSAGEM_PADRAO) {
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
