import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4199 } from '../figures/Figures';

export default function BrownianProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ブラウン運動は、時間をどこから始めても、また尺度を変えて見ても、同じような姿をしています。この自己相似性のおかげで、多くの量が簡単な計算で求まります。</p>

            <p className="leading-relaxed">一方で、道は非常に激しく振動します。その激しさを正確に表すのが二次変動です。ふつうの滑らかな関数では <InlineMath math="0" /> になる量が、ブラウン運動では経過時間に等しくなります。この違いが、第4章の伊藤の公式の源になります。この節では基本的な性質をまとめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス過程としての性質</h2>

            <p className="leading-relaxed">ブラウン運動の有限次元分布は正規分布なので、平均と共分散で完全に決まります。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (ガウス過程としての特徴づけ)">
                <p>道が連続な過程 <InlineMath math="B" /> がブラウン運動であることと、平均 <InlineMath math="0" />、共分散 <InlineMath math="\min(s,t)" /> のガウス過程で <InlineMath math="B_0 = 0" /> を満たすことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ブラウン運動の有限次元の値は独立な正規増分の1次変換だからガウスで、共分散は前の節の例のとおり <InlineMath math="\min(s,t)" /> である。逆に、増分はガウスベクトルの1次変換だからガウスである。重ならない区間の増分の共分散は、最小値の式を展開すると <InlineMath math="0" /> になり、各増分の分散は <InlineMath math="t - s" /> である。多次元の一意性定理より、無相関なガウスベクトルの特性関数は積に分かれ、成分は独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特徴づけの便利さは、次のように共分散を計算するだけでブラウン運動かどうかを判定できる点にあります。</p>

            <ContentBox type="example" title="Example 3.2-1 (不変性を共分散で確かめる)">
                <p><InlineMath math="X_t = B_{4t}/2" /> は平均 <InlineMath math="0" /> のガウス過程で、<InlineMath math="\mathrm{Cov}(X_s, X_t) = \min(4s, 4t)/4 = \min(s,t)" /> である。よって <InlineMath math="X" /> もブラウン運動である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ方法で、次の不変性がすべて確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (不変性)">
                <p><InlineMath math="B" /> をブラウン運動とする。次の過程はすべてブラウン運動である。</p>
                <p className="mt-2">(1) <InlineMath math="-B_t" /></p>
                <p className="mt-2">(2) <InlineMath math="c^{-1/2} B_{ct}" />（<InlineMath math="c > 0" />）</p>
                <p className="mt-2">(3) <InlineMath math="B_{s+t} - B_s" />（<InlineMath math="s \geq 0" />）</p>
                <p className="mt-2">(4) <InlineMath math="t B_{1/t}" />（<InlineMath math="t = 0" /> では <InlineMath math="0" />）</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どれも平均 <InlineMath math="0" /> のガウス過程で、共分散は直接計算で <InlineMath math="\min(s,t)" /> になる。(4) の <InlineMath math="t > 0" /> での道は連続である。<InlineMath math="t \to 0" /> で <InlineMath math="0" /> に収束するという事象は、有理数の時刻だけで表せる。有理数の時刻の有限次元分布は <InlineMath math="B" /> と同じだから、この事象の確率は <InlineMath math="B" /> の場合と同じく <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(4) は、無限の彼方の振る舞いと原点の近くの振る舞いが対応することを表しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルチンゲールと二次変動</h2>

            <p className="leading-relaxed">増分の独立性から、いくつかのマルチンゲールが得られます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (ブラウン運動のマルチンゲール)">
                <p><InlineMath math="B" /> が <InlineMath math="(\mathcal{F}_t)" /> ブラウン運動ならば、<InlineMath math="B_t" />、<InlineMath math="B_t^2 - t" />、<InlineMath math="\exp(\theta B_t - \theta^2 t/2)" /> はマルチンゲールである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D = B_t - B_s" /> は <InlineMath math="\mathcal{F}_s" /> と独立で <InlineMath math="N(0, t-s)" /> に従う。<InlineMath math="E[D] = 0" /> より第1の主張を得る。<InlineMath math="B_t^2 = B_s^2 + 2 B_s D + D^2" /> の条件付き期待値は <InlineMath math="B_s^2 + (t - s)" /> である。<InlineMath math="E[e^{\theta D}] = e^{\theta^2 (t-s)/2}" /> より第3の主張も従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第2のマルチンゲールは、ブラウン運動の2乗が平均的に時間の速さで増えることを表します。これを道ごとの性質にしたものが次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (二次変動)">
                <p>区間 <InlineMath math="[0,t]" /> の分割 <InlineMath math="0 = s_0 < s_1 < \cdots < s_n = t" /> の幅の最大値を <InlineMath math="|\Delta|" /> とする。<InlineMath math="|\Delta| \to 0" /> のとき、次の和は <InlineMath math="t" /> に <InlineMath math="L^2" /> 収束する。</p>
                <BlockMath math="Q_\Delta = \sum_{k=1}^n (B_{s_k} - B_{s_{k-1}})^2" />
                <p className="mt-2">また、<InlineMath math="2^n" /> 等分の分割では概収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta_k = s_k - s_{k-1}" /> とする。<InlineMath math="(\Delta_k B)^2 - \delta_k" /> は独立で平均 <InlineMath math="0" />、分散 <InlineMath math="2 \delta_k^2" /> だから</p>
                <BlockMath math="E[(Q_\Delta - t)^2] = 2 \sum_k \delta_k^2 \leq 2 t |\Delta|" />
                <p className="mt-2">となる。<InlineMath math="2^n" /> 等分では右辺が <InlineMath math="2 t^2 2^{-n}" /> で和が有限だから、チェビシェフの不等式とボレル・カンテリの補題より概収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>増分の2乗和。分割を細かくすると、直線 <InlineMath math="t" /> に近づく。</>}>
                <Fig4199 />
            </Figure>

            <p className="leading-relaxed">滑らかな道では、増分の2乗和は分割の幅とともに <InlineMath math="0" /> に近づきます。ブラウン運動がそうならないことから、次の結論が得られます。</p>

            <ContentBox type="example" title="Example 3.2-2 (変動の非有界性)">
                <p>二次変動の極限が <InlineMath math="t > 0" /> である道では、折れ線の長さ <InlineMath math="\displaystyle \sum |\Delta_k B|" /> は有界でない。<InlineMath math="Q_\Delta" /> は、増分の絶対値の最大値と長さの積以下である。最大値は連続性より <InlineMath math="0" /> に近づくので、長さは無限大に発散する。</p>
            </ContentBox>

            <p className="leading-relaxed">したがって、ブラウン運動の道に沿った積分は、通常のリーマン・スティルチェス積分としては定義できません。</p>

            <ContentBox type="remark" title="二次変動の記法">
                <p>二次変動の性質を、<InlineMath math="(dB_t)^2 = dt" /> と略記することがあります。形式的な記号にすぎませんが、伊藤の公式を覚えるにはとても便利です。</p>
            </ContentBox>

            <p className="leading-relaxed">これらの性質は、この章の残りと第4章で繰り返し使います。</p>

            <p className="leading-relaxed">不変性とマルチンゲール性は、計算の負担を大きく減らす性質です。たとえば時間の尺度を変える性質を使えば、時刻1についての結果から、任意の時刻の結果がただちに得られます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ブラウン運動は、平均 <InlineMath math="0" />、共分散 <InlineMath math="\min(s,t)" /> の連続ガウス過程である。</li>
                    <li>反転、尺度変換、時間の移動、時間反転で不変である。</li>
                    <li>二次変動は経過時間に等しく、道の長さは無限大である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
