'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import FadeIn from '@/components/FadeIn'
import CustomCursor from '@/components/CustomCursor'
import MagneticButton from '@/components/MagneticButton'
import ParticleField, { FloatingOrbs } from '@/components/ParticleField'
import { AnimatedLink, Marquee } from '@/components/AnimatedElements'

export default function RecruitPage() {
  return (
    <>
      <CustomCursor />
      <main className="min-h-screen bg-[#0A0A0A] cursor-none">
        {/* Header */}
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="fixed top-0 left-0 right-0 z-50 w-full h-20 px-20 flex items-center justify-between bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5"
        >
          <span className="text-white text-lg font-semibold tracking-[3px]">
            PROJECT GROUP RECRUIT
          </span>
          <nav className="flex items-center gap-12">
            {['About', 'Jobs', 'Culture', 'People'].map((item) => (
              <AnimatedLink
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-[13px] tracking-[1px] ${
                  item === 'Jobs' ? 'text-white' : 'text-gray-500 hover:text-white'
                } transition-colors`}
              >
                {item}
              </AnimatedLink>
            ))}
            <MagneticButton className="bg-white text-[#0A0A0A] px-7 py-3 rounded-full text-[13px] font-medium tracking-[1px] hover:bg-gray-100 transition-colors">
              応募する
            </MagneticButton>
          </nav>
        </motion.header>

        {/* Hero Section */}
        <section className="relative w-full min-h-screen bg-[#0A0A0A] overflow-hidden pt-20">
          <FloatingOrbs />
          <ParticleField count={15} />

          <div className="relative z-10 px-20 pt-24">
            <FadeIn delay={0.3}>
              <span className="inline-block px-5 py-2 rounded-full border border-[#333333] text-gray-500 text-xs font-medium tracking-[2px]">
                RECRUIT 2025
              </span>
            </FadeIn>

            <div className="mt-16 space-y-4">
              <FadeIn delay={0.4}>
                <h1 className="text-[120px] font-extralight text-white tracking-tight leading-[1.1]">
                  未来を、
                </h1>
              </FadeIn>
              <FadeIn delay={0.5}>
                <h1 className="text-[120px] font-extralight text-white tracking-tight leading-[1.1]">
                  共に創る。
                </h1>
              </FadeIn>
            </div>

            <FadeIn delay={0.6}>
              <p className="mt-24 w-[600px] text-gray-500 text-lg font-light tracking-[1px] leading-loose">
                私たちは、テクノロジーの力で社会課題を解決し、<br />
                より良い未来を創造するチームを探しています。
              </p>
            </FadeIn>

            <FadeIn delay={0.7}>
              <div className="mt-16 flex items-center gap-6">
                <MagneticButton className="flex items-center gap-3 bg-white text-[#0A0A0A] px-12 py-5 rounded-full text-[15px] font-medium tracking-[1px] hover:bg-gray-100 transition-colors">
                  募集職種を見る
                  <span>→</span>
                </MagneticButton>
                <AnimatedLink href="#about" className="text-gray-500 text-[15px] tracking-[1px] hover:text-white transition-colors">
                  会社について
                </AnimatedLink>
              </div>
            </FadeIn>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
            />
            <span className="text-[#606060] text-[10px] tracking-[2px]">SCROLL</span>
          </motion.div>
        </section>

        {/* Mission Section */}
        <section id="about" className="w-full bg-white py-40 px-20">
          <div className="flex justify-between mb-20">
            <div className="space-y-6">
              <FadeIn>
                <span className="text-gray-500 text-xs font-medium tracking-[3px]">OUR MISSION</span>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="text-[56px] font-light text-[#0A0A0A] leading-[1.3] tracking-tight w-[600px]">
                  テクノロジーで、<br />
                  人と社会の可能性を<br />
                  拡げる。
                </h2>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <p className="w-[420px] text-[#606060] text-base font-light leading-loose tracking-[0.5px]">
                私たちは「挑戦」「共創」「誠実」を大切にし、<br />
                一人ひとりが主体的に行動できる<br />
                環境づくりを目指しています。<br /><br />
                多様なバックグラウンドを持つ仲間と共に、<br />
                新しい価値を生み出していきましょう。
              </p>
            </FadeIn>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Challenge', desc: '失敗を恐れず、常に新しいことに挑戦し続ける姿勢を大切にします。', gradient: 'from-indigo-600 to-cyan-500' },
              { num: '02', title: 'Co-creation', desc: '多様な視点を尊重し、チームで協力して価値を生み出します。', gradient: 'from-cyan-500 to-emerald-500' },
              { num: '03', title: 'Integrity', desc: '誠実さを持ち、ステークホルダーとの信頼関係を築きます。', gradient: 'from-amber-500 to-red-500' },
            ].map((value, index) => (
              <FadeIn key={value.num} delay={index * 0.1}>
                <div className="bg-[#F8F8F8] rounded-2xl p-10 border border-[#E8E8E8] h-full hover:shadow-lg transition-shadow">
                  <span className="text-5xl font-extralight text-[#D0D0D0] tracking-tight">{value.num}</span>
                  <h3 className="text-2xl font-medium text-[#0A0A0A] tracking-[1px] mt-6">{value.title}</h3>
                  <p className="text-[#606060] text-sm font-light leading-relaxed tracking-[0.5px] mt-6">
                    {value.desc}
                  </p>
                  <div className={`w-[60px] h-[3px] rounded-sm bg-gradient-to-r ${value.gradient} mt-6`} />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Jobs Section */}
        <section id="jobs" className="w-full bg-[#0A0A0A] py-40 px-20">
          <div className="flex justify-between items-start mb-16">
            <div className="space-y-6">
              <FadeIn>
                <span className="text-gray-500 text-xs font-medium tracking-[3px]">OPEN POSITIONS</span>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="text-5xl font-light text-white tracking-[2px]">募集職種</h2>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <MagneticButton className="flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#404040] text-white text-[13px] tracking-[1px] hover:bg-white/5 transition-colors">
                すべての職種を見る
                <span>→</span>
              </MagneticButton>
            </FadeIn>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              {
                category: 'Engineering',
                type: '正社員',
                title: 'フロントエンド\nエンジニア',
                desc: 'React/TypeScriptを用いたプロダクト開発をリードしていただきます。',
                location: '東京・リモート可',
              },
              {
                category: 'Engineering',
                type: '正社員',
                title: 'バックエンド\nエンジニア',
                desc: 'Go/Pythonを用いたAPI設計・開発を担当していただきます。',
                location: '東京・リモート可',
              },
              {
                category: 'Design',
                type: '正社員',
                title: 'プロダクト\nデザイナー',
                desc: 'ユーザー体験設計からUIデザインまで一貫して担当していただきます。',
                location: '東京',
              },
            ].map((job, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-[#141414] rounded-2xl p-8 border border-[#222222] h-full hover:border-[#333] transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="bg-[#1E1E1E] text-gray-500 text-[11px] font-medium px-3.5 py-1.5 rounded-full tracking-[1px]">
                      {job.category}
                    </span>
                    <span className="text-[#606060] text-[11px] tracking-[1px]">{job.type}</span>
                  </div>
                  <h3 className="text-white text-[22px] font-medium leading-[1.4] tracking-[0.5px] mt-6 whitespace-pre-line">
                    {job.title}
                  </h3>
                  <p className="text-gray-500 text-[13px] font-light leading-relaxed tracking-[0.5px] mt-6">
                    {job.desc}
                  </p>
                  <div className="border-t border-[#222222] mt-6 pt-4 flex justify-between items-center">
                    <span className="text-[#606060] text-xs font-light tracking-[0.5px]">{job.location}</span>
                    <span className="text-white text-[13px] tracking-[1px] hover:opacity-70 transition-opacity cursor-pointer">
                      詳細 →
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* People Section */}
        <section id="people" className="w-full bg-[#F5F5F5] py-40 px-20">
          <FadeIn>
            <span className="text-gray-500 text-xs font-medium tracking-[3px]">PEOPLE</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-5xl font-light text-[#0A0A0A] tracking-[2px] mt-6">働く人たち</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#606060] text-base font-light tracking-[0.5px] mt-6 mb-16">
              私たちのチームで活躍するメンバーの声をお届けします
            </p>
          </FadeIn>

          <div className="grid grid-cols-3 gap-6">
            {[
              {
                name: '田中 美咲',
                role: 'フロントエンドエンジニア / 2022年入社',
                quote: '「自分のアイデアがすぐにプロダクトに反映される環境が刺激的です」',
                gradient: 'from-indigo-600/20 via-[#E0E0E0] to-[#E0E0E0]',
              },
              {
                name: '佐藤 健太',
                role: 'バックエンドエンジニア / 2021年入社',
                quote: '「技術的な挑戦と成長の機会が豊富にあります」',
                gradient: 'from-cyan-500/20 via-[#E0E0E0] to-[#E0E0E0]',
              },
              {
                name: '鈴木 あかり',
                role: 'プロダクトデザイナー / 2023年入社',
                quote: '「デザイナーの意見が尊重される文化が心地よいです」',
                gradient: 'from-emerald-500/20 via-[#E0E0E0] to-[#E0E0E0]',
              },
            ].map((person, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-shadow">
                  <div className={`w-full h-80 bg-gradient-to-b ${person.gradient}`} />
                  <div className="p-8 space-y-5">
                    <div className="space-y-2">
                      <h3 className="text-[#0A0A0A] text-xl font-medium tracking-[1px]">{person.name}</h3>
                      <p className="text-gray-500 text-xs tracking-[0.5px]">{person.role}</p>
                    </div>
                    <p className="text-[#404040] text-sm font-light leading-relaxed tracking-[0.5px]">
                      {person.quote}
                    </p>
                    <AnimatedLink href="#" className="inline-block text-[#0A0A0A] text-[13px] tracking-[1px]">
                      インタビューを読む →
                    </AnimatedLink>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="w-full bg-white py-40 px-20">
          <FadeIn>
            <span className="text-gray-500 text-xs font-medium tracking-[3px]">BENEFITS</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-5xl font-light text-[#0A0A0A] tracking-[2px] mt-6 mb-16">福利厚生・制度</h2>
          </FadeIn>

          <div className="grid grid-cols-4 gap-6">
            {[
              { icon: '🏠', title: 'リモートワーク', desc: '週3日までのリモートワークが可能。柔軟な働き方をサポートします。' },
              { icon: '📚', title: '学習支援', desc: '書籍購入補助、カンファレンス参加費用を全額負担します。' },
              { icon: '💪', title: '健康サポート', desc: '健康診断、ジム補助、メンタルヘルスケアを提供します。' },
              { icon: '🎉', title: '有給休暇', desc: '入社初日から有給休暇を付与。年間休日125日以上を保証。' },
            ].map((benefit, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-[#F8F8F8] rounded-2xl p-8 space-y-5 h-full hover:bg-[#F0F0F0] transition-colors">
                  <div className="w-12 h-12 bg-[#0A0A0A] rounded-xl flex items-center justify-center text-xl">
                    {benefit.icon}
                  </div>
                  <h3 className="text-[#0A0A0A] text-lg font-medium tracking-[0.5px]">{benefit.title}</h3>
                  <p className="text-[#606060] text-sm font-light leading-relaxed tracking-[0.5px]">
                    {benefit.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Flow Section */}
        <section className="w-full bg-[#0A0A0A] py-40 px-20">
          <div className="text-center mb-20">
            <FadeIn>
              <span className="text-gray-500 text-xs font-medium tracking-[3px]">SELECTION PROCESS</span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="text-5xl font-light text-white tracking-[2px] mt-6">選考フロー</h2>
            </FadeIn>
          </div>

          <div className="flex justify-center">
            {[
              { num: '01', title: '書類選考', desc: '履歴書・職務経歴書を\nご提出ください' },
              { num: '02', title: 'カジュアル面談', desc: 'オンラインで気軽に\nお話しましょう' },
              { num: '03', title: '技術面接', desc: '技術的なスキルや\n経験を確認します' },
              { num: '04', title: '最終面接', desc: '経営陣との面接を\n行います' },
            ].map((step, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="w-[280px] text-center p-8 space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-full border border-[#404040] flex items-center justify-center hover:border-indigo-500 transition-colors">
                    <span className="text-white text-xl font-light tracking-[1px]">{step.num}</span>
                  </div>
                  <h3 className="text-white text-lg font-medium tracking-[1px]">{step.title}</h3>
                  <p className="text-gray-500 text-[13px] font-light leading-relaxed tracking-[0.5px] whitespace-pre-line">
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative w-full py-40 px-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-[#0A0A0A] to-[#0A0A0A]" />
          <div className="relative z-10 text-center space-y-8">
            <FadeIn>
              <h2 className="text-5xl font-light text-white tracking-[2px]">
                一緒に未来を創りませんか？
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-gray-400 text-lg font-light tracking-[0.5px]">
                私たちは、あなたの挑戦を待っています
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex justify-center gap-6 pt-4">
                <MagneticButton className="bg-white text-[#0A0A0A] px-12 py-5 rounded-full text-[15px] font-medium tracking-[1px] hover:bg-gray-100 transition-colors">
                  募集職種を見る →
                </MagneticButton>
                <MagneticButton className="border border-[#404040] text-white px-12 py-5 rounded-full text-[15px] tracking-[1px] hover:bg-white/5 transition-colors">
                  会社について
                </MagneticButton>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Marquee */}
        <div className="bg-[#0A0A0A] py-8 border-y border-white/5 overflow-hidden">
          <Marquee className="text-white/20 text-6xl font-extralight tracking-widest">
            <span className="mx-8">CHALLENGE</span>
            <span className="mx-8">•</span>
            <span className="mx-8">CO-CREATION</span>
            <span className="mx-8">•</span>
            <span className="mx-8">INTEGRITY</span>
            <span className="mx-8">•</span>
          </Marquee>
        </div>

        {/* Footer */}
        <footer className="w-full bg-[#0A0A0A] py-16 px-20">
          <div className="flex justify-between items-start">
            <FadeIn>
              <div className="space-y-4">
                <span className="text-white text-lg font-semibold tracking-[3px]">
                  PROJECT GROUP
                </span>
                <p className="text-gray-500 text-sm tracking-[0.5px]">
                  © 2025 Project Group Inc. All rights reserved.
                </p>
              </div>
            </FadeIn>
            <div className="flex gap-16">
              {[
                { title: '採用情報', links: ['募集職種', '福利厚生', '選考フロー'] },
                { title: '会社情報', links: ['About', 'Culture', 'People'] },
                { title: 'SNS', links: ['Twitter', 'LinkedIn', 'Note'] },
              ].map((group, i) => (
                <FadeIn key={i} delay={0.1 * (i + 1)}>
                  <div className="space-y-4">
                    <span className="text-white text-sm font-medium tracking-[1px]">{group.title}</span>
                    <div className="space-y-3">
                      {group.links.map((link) => (
                        <AnimatedLink
                          key={link}
                          href="#"
                          className="block text-gray-500 text-sm hover:text-white transition-colors"
                        >
                          {link}
                        </AnimatedLink>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
