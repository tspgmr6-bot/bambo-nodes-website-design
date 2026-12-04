import { Box, Cpu, Gamepad2, HardDrive, Settings2 } from 'lucide-react'
import { discordTicketUrl } from '@/lib/bambo-config'

const details = [
  { icon: Cpu, title: 'AMD EPYC performance', text: 'Minecraft Performance plans run on AMD EPYC 9 infrastructure in Mumbai.' },
  { icon: HardDrive, title: 'Fast SSD storage', text: 'Choose from plan-specific SSD storage to match your world.' },
  { icon: Gamepad2, title: 'Your Minecraft world', text: 'Ask our team about supported versions and server software for your setup.' },
  { icon: Settings2, title: 'Server management', text: 'Contact our team for control panel access and available management tools.' },
]
const questions = [
  { question: 'Which Minecraft versions are supported?', answer: 'Contact our support team with the version and server software you want to run so we can confirm compatibility.' },
  { question: 'Where are the Minecraft Performance plans hosted?', answer: 'The listed Performance Minecraft plans are hosted on AMD EPYC 9 infrastructure in Mumbai, India.' },
  { question: 'How do I choose a plan?', answer: 'Compare the memory, CPU and storage listed for each plan. Our support team can help you choose the right resources for your community.' },
  { question: 'How do I get help with my server?', answer: 'Open a support ticket through our Discord community and our team will help with your hosting questions.' },
]
export function MinecraftDetails() {
  return <><section className="premium-section minecraft-details"><div className="page-shell"><div className="premium-section-heading"><span className="premium-eyebrow"><span /> BUILT FOR YOUR COMMUNITY</span><h2>Your world, <em>powered up.</em></h2><p>Performance and support for the next great adventure.</p></div><div className="minecraft-detail-grid">{details.map(({ icon: Icon, title, text }) => <article className="premium-feature" key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div><div className="minecraft-panel-note"><Box size={24} aria-hidden="true" /><div><h3>Control your experience</h3><p>Need details on the panel or a specific Minecraft version? Our team can help you find the right setup.</p></div><a href={discordTicketUrl} target="_blank" rel="noreferrer" className="button button-secondary">Ask our team</a></div></div></section><section className="premium-section minecraft-faq"><div className="page-shell vps-faq-layout"><div className="section-heading section-heading-left"><span className="premium-eyebrow"><span /> MINECRAFT FAQ</span><h2>Questions, <span>answered.</span></h2><p>Everything you need to get your world started.</p></div><div className="vps-faq-list">{questions.map((item) => <details className="vps-faq-item" key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div></section></>
}
