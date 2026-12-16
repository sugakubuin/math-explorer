import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function RolleTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                第1章で <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法による極限・連続性・微分可能性の厳密な定義を学びました。
                本章では、それらの道具を用いて微分学の中心的な定理群である<strong>平均値の定理</strong>を証明していきます。
                まず出発点として、ロルの定理を証明し、その仮定の重要性を確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極値の必要条件</h2>

            <p>
                関数のグラフの山の頂上や谷の底では、接線が水平になるはずだという直観があります。この直観を正確に述べるには、まず「山」「谷」にあたる概念を定義しておく必要があります。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (極大値・極小値)">
                <p>関数 <InlineMath math="f" /> が <InlineMath math="c" /> を含む区間で定義されているとする。<InlineMath math="c" /> のある近傍（<InlineMath math="\delta > 0" /> に対する <InlineMath math="|x - c| < \delta" />）で常に</p>
                <BlockMath math="f(x) \leq f(c)" />
                <p>が成り立つとき、<InlineMath math="f(c)" /> を <InlineMath math="f" /> の<b>極大値（local maximum）</b>といい、</p>
                <BlockMath math="f(x) \geq f(c)" />
                <p>が成り立つとき<b>極小値（local minimum）</b>という。両者をあわせて<b>極値（extremum）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (三次関数の極値)">
                <p><InlineMath math="f(x) = x^3 - 3x" /> では、<InlineMath math="f'(x) = 3(x^2 - 1)" /> であり、<InlineMath math="x = -1" /> の近くで <InlineMath math="f" /> は増加から減少に、<InlineMath math="x = 1" /> の近くで減少から増加に転じる。したがって <InlineMath math="x = -1" /> で極大値 <InlineMath math="f(-1) = 2" />、<InlineMath math="x = 1" /> で極小値 <InlineMath math="f(1) = -2" /> をとり、どちらでも <InlineMath math="f'" /> は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p>
                極値をとる点で接線が水平になることを、次の定理として定式化します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 2.1-1 (内点における極値の必要条件：<InlineMath math="f'(c) = 0" />)</span>}>
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> が開区間 <InlineMath math="(a, b)" /> に含まれる点 <InlineMath math="c" /> で極値（極大値または極小値）をとり、かつ <InlineMath math="f" /> が <InlineMath math="c" /> で微分可能であるとする。
                    このとき、
                </p>
                <BlockMath math="f'(c) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    <InlineMath math="f" /> が <InlineMath math="c" /> で極大値をとる場合を示す（極小の場合も同様）。
                    極大の定義より、ある <InlineMath math="\delta > 0" /> が存在して、
                </p>
                <BlockMath math="|x - c| < \delta \implies f(x) \leq f(c)" />
                <p className="leading-relaxed">
                    すなわち <InlineMath math="f(x) - f(c) \leq 0" /> が <InlineMath math="c" /> の近くで成り立つ。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="f" /> は <InlineMath math="c" /> で微分可能なので、導関数の定義から右側極限と左側極限を考える。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>右側（<InlineMath math="h > 0" />）：</strong>
                </p>
                <BlockMath math="\frac{f(c + h) - f(c)}{h} \leq 0 \quad (\text{分子} \leq 0, \text{分母} > 0)" />
                <p className="leading-relaxed">
                    よって <InlineMath math="\displaystyle \lim_{h \to 0+} \frac{f(c+h) - f(c)}{h} \leq 0" /> である。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>左側（<InlineMath math="h < 0" />）：</strong>
                </p>
                <BlockMath math="\frac{f(c + h) - f(c)}{h} \geq 0 \quad (\text{分子} \leq 0, \text{分母} < 0)" />
                <p className="leading-relaxed">
                    よって <InlineMath math="\displaystyle \lim_{h \to 0-} \frac{f(c+h) - f(c)}{h} \geq 0" /> である。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="f" /> が <InlineMath math="c" /> で微分可能であるから、左側極限と右側極限は等しく <InlineMath math="f'(c)" /> に一致する。
                    したがって <InlineMath math="f'(c) \leq 0" /> かつ <InlineMath math="f'(c) \geq 0" /> であり、<InlineMath math="f'(c) = 0" /> が得られる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理が主張するのは必要条件であり、逆は成り立ちません。次の例でその違いを確かめておきます。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (必要条件であって十分条件ではない例)">
                <p><InlineMath math="f(x) = x^3" /> は <InlineMath math="f'(0) = 0" /> をみたすが、<InlineMath math="x < 0" /> で <InlineMath math="f(x) < f(0)" />、<InlineMath math="x > 0" /> で <InlineMath math="f(x) > f(0)" /> であるから、<InlineMath math="x = 0" /> は極値ではない。また <InlineMath math="f(x) = |x|" /> は <InlineMath math="x = 0" /> で極小値をとるが微分可能ではなく、<InlineMath math="f'(0) = 0" /> という結論は適用できない。したがって、Theorem 2.1-1 の「微分可能」という仮定も省けない。</p>
            </ContentBox>

            <p>
                この「極値での導関数がゼロ」という必要条件は、初等的な微分法でも用いられるおなじみの結果ですが、その証明を厳密に書くと上のようになります。
                右側極限と左側極限からの「はさみうち」構造が鍵です。
            </p>
            <p className="mt-2">
                この補題を踏まえて、いよいよ本章の主役であるロルの定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロルの定理</h2>

            <ContentBox type="theorem" title="Theorem 2.1-2 (ロルの定理)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> が次の3条件を満たすとする。
                </p>
                <ol className="list-decimal pl-6 space-y-1 mt-2">
                    <li><InlineMath math="f" /> は閉区間 <InlineMath math="[a, b]" /> 上で連続</li>
                    <li><InlineMath math="f" /> は開区間 <InlineMath math="(a, b)" /> 上で微分可能</li>
                    <li><InlineMath math="f(a) = f(b)" /></li>
                </ol>
                <p className="leading-relaxed mt-2">
                    このとき、ある <InlineMath math="c \in (a, b)" /> が存在して</p>
                <BlockMath math="f'(c) = 0" />
                <p>が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    <InlineMath math="f" /> は閉区間 <InlineMath math="[a, b]" /> 上の連続関数であるから、最大値・最小値の定理（ワイエルシュトラスの定理）より、<InlineMath math="f" /> は <InlineMath math="[a, b]" /> 上で最大値 <InlineMath math="M" /> と最小値 <InlineMath math="m" /> をとる。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>場合1：</strong> <InlineMath math="M = m" /> の場合。<InlineMath math="f" /> は <InlineMath math="[a, b]" /> 上で定数関数であるから、
                    任意の <InlineMath math="c \in (a, b)" /> で <InlineMath math="f'(c) = 0" /> である。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>場合2：</strong> <InlineMath math="M > m" /> の場合。
                    <InlineMath math="f(a) = f(b)" /> なので、最大値 <InlineMath math="M" /> と最小値 <InlineMath math="m" /> の少なくとも一方は端点 <InlineMath math="a, b" /> 以外の点で達成される。
                    すなわち、ある <InlineMath math="c \in (a, b)" /> で <InlineMath math="f" /> が極値をとる。
                    <InlineMath math="f" /> は <InlineMath math="(a, b)" /> 上で微分可能であるから、Theorem 2.1-1 より <InlineMath math="f'(c) = 0" /> が成り立つ。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>ロルの定理。<InlineMath math="f(a)=f(b)" /> ならば、グラフの接線が <InlineMath math="x" /> 軸に平行になる点 <InlineMath math="c" /> がある。</>}>
                <Fig2_1_1 />
            </Figure>

            <p>
                ロルの定理は、方程式の解の個数や位置を調べる場面で使われます。具体例を見ておきましょう。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (ロルの定理の適用例)">
                <p><InlineMath math="f(x) = x^2 - 3x + 2" /> を <InlineMath math="[1, 2]" /> で考える。<InlineMath math="f" /> は連続かつ微分可能で、<InlineMath math="f(1) = f(2) = 0" /> である。ロルの定理により <InlineMath math="f'(c) = 2c - 3 = 0" /> となる <InlineMath math="c \in (1, 2)" /> が存在し、実際 <InlineMath math="c = \tfrac{3}{2}" /> がこれにあたる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (方程式の実数解の個数)">
                <p>方程式 <InlineMath math="x^3 + x - 1 = 0" /> はちょうど1つの実数解をもつ。<InlineMath math="f(x) = x^3 + x - 1" /> は <InlineMath math="f(0) = -1 < 0" />、<InlineMath math="f(1) = 1 > 0" /> なので、中間値の定理により <InlineMath math="(0, 1)" /> に解が存在する。もし相異なる2つの実数解 <InlineMath math="\alpha < \beta" /> があれば、<InlineMath math="f(\alpha) = f(\beta) = 0" /> であるから、ロルの定理により <InlineMath math="f'(c) = 0" /> となる <InlineMath math="c \in (\alpha, \beta)" /> が存在する。しかし <InlineMath math="f'(x) = 3x^2 + 1 > 0" /> であるからこれは不可能であり、実数解はただ1つである。</p>
            </ContentBox>

            <p>
                ロルの定理の証明は、「最大値・最小値の定理（ワイエルシュトラスの定理）」と Theorem 2.1-1 を組み合わせた美しい論証でした。
                この定理の3つの仮定はすべて本質的であり、いずれか1つでも欠けると定理は成り立たなくなります。
                それを反例で確認しましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">仮定の重要性</h2>

            <ContentBox type="remark" title="ロルの定理の各仮定を外した反例">
                <p className="leading-relaxed">
                    ロルの定理の3つの仮定はすべて本質的であり、いずれか1つでも欠けると定理は成り立ちません。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">仮定1を外した場合（閉区間上の連続性の欠如）</h3>
                <p className="leading-relaxed">
                    <InlineMath math="[0, 1]" /> 上で
                </p>
                <BlockMath math="f(x) = \begin{cases} x & (0 \leq x < 1) \\ 0 & (x = 1) \end{cases}" />
                <p className="leading-relaxed">
                    と定義する。<InlineMath math="f(0) = f(1) = 0" /> であり <InlineMath math="(0, 1)" /> 上で微分可能（<InlineMath math="f'(x) = 1 \neq 0" />）だが、<InlineMath math="f" /> は <InlineMath math="x = 1" /> で不連続であるため、<InlineMath math="f'(c) = 0" /> となる <InlineMath math="c" /> は存在しない。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">仮定2を外した場合（開区間上の微分可能性の欠如）</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x) = |x|" /> を <InlineMath math="[-1, 1]" /> 上で考える。<InlineMath math="f(-1) = f(1) = 1" /> であり <InlineMath math="f" /> は連続だが、<InlineMath math="x = 0" /> で微分不可能。
                    実際に <InlineMath math="f'(x) = 1" /> (<InlineMath math="x > 0" />) または <InlineMath math="f'(x) = -1" /> (<InlineMath math="x < 0" />) であり、<InlineMath math="f'(c) = 0" /> となる <InlineMath math="c \in (-1, 1)" /> は存在しない。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">仮定3を外した場合（端点の値の不一致）</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x) = x" /> を <InlineMath math="[0, 1]" /> 上で考える。<InlineMath math="f(0) = 0 \neq 1 = f(1)" /> であり、<InlineMath math="f'(x) = 1 \neq 0" /> であるから、<InlineMath math="f'(c) = 0" /> となる <InlineMath math="c" /> は存在しない。
                </p>
            </ContentBox>

            <p>
                反例を1つ別の形で確かめておくと、各仮定の役割がより明確になります。特に、導関数が存在しない点が1つあるだけで結論が崩れることに注意してください。
            </p>

            <ContentBox type="example" title="Example 2.1-5 (微分可能性を欠く例)">
                <p><InlineMath math="f(x) = x^{2/3}" /> を <InlineMath math="[-1, 1]" /> で考える。<InlineMath math="f" /> は連続で <InlineMath math="f(-1) = f(1) = 1" /> をみたすが、<InlineMath math="x \neq 0" /> で <InlineMath math="f'(x) = \dfrac{2}{3}x^{-1/3}" /> は決して <InlineMath math="0" /> にならず、<InlineMath math="x = 0" /> では差分商 <InlineMath math="h^{-1/3}" /> が発散して微分可能でない。したがって <InlineMath math="f'(c) = 0" /> となる <InlineMath math="c \in (-1, 1)" /> は存在しない。</p>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「ロルの定理」を学びました。大切な点を次に整理します。続く §2.2 では「ラグランジュの平均値定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分可能な点で極値をとるならば <InlineMath math="f'(c) = 0" /> である（Theorem 2.1-1）。</li>
                    <li>ロルの定理：閉区間連続、開区間微分可能、端点の値が等しいとき、<InlineMath math="f'(c) = 0" /> となる内点 <InlineMath math="c" /> が存在する（Theorem 2.1-2）。</li>
                    <li>3つの仮定（連続性、微分可能性、端点条件）はすべて本質的であり、反例で確認できる。</li>
                    <li>極大値・極小値を定義し、極値の必要条件が <InlineMath math="f'(c) = 0" /> であること、およびその逆が成り立たないことを例で確かめた。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
