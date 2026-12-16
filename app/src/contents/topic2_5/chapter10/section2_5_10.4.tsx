import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_4_1 } from '../figures/Figures';

export default function BanachFixedPointTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                完備距離空間の上では、ある種の写像が必ず「不動点（自分自身へ移る点）」を持つことが保証されます。
                これは単なる抽象的な定理ではなく、方程式の近似解を求めるための強力な理論的根拠となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮小写像</h2>

            <p>
                写像によって 2 点間の距離が確実に縮まるような写像を定義します。
            </p>

            <ContentBox type="definition" title="Definition 10.4-1 (縮小写像)">
                <p>
                    距離空間 <InlineMath math="(X, d)" /> からそれ自身への写像 <InlineMath math="f: X \to X" /> が<strong>縮小写像 (Contraction mapping)</strong> であるとは、
                    ある定数 <InlineMath math="k \in [0, 1)" /> が存在して、任意の <InlineMath math="x, y \in X" /> に対し
                    <BlockMath math="d(f(x), f(y)) \leq k \cdot d(x, y)" />
                    が成り立つことをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-1 (縮小写像の例と非例)">
                <p>(1) <InlineMath math="f(x) = x/2" />（<InlineMath math="\mathbb{R} \to \mathbb{R}" />）は縮小写像である。<InlineMath math="|f(x) - f(y)| = \frac{1}{2}|x - y|" /> より <InlineMath math="k = 1/2" /> をとれる。</p>
                <p className="mt-2">(2) <InlineMath math="f(x) = x + 1" />（<InlineMath math="\mathbb{R} \to \mathbb{R}" />）は縮小写像でない。<InlineMath math="|f(x) - f(y)| = |x - y|" /> であり、比率は <InlineMath math="1" /> であって <InlineMath math="1" /> 未満の定数で抑えられない。実際、この <InlineMath math="f" /> は不動点をもたない。</p>
                <p className="mt-2">(3) 恒等写像でない定数写像 <InlineMath math="f(x) = c" /> は、<InlineMath math="k = 0" /> の縮小写像である。</p>
            </ContentBox>

            <p className="mt-4">
                縮小写像は単に距離が縮まるだけでなく、「縮まる比率が 1 未満の定数で抑えられている」ことが重要です。
            </p>

            <ContentBox type="proposition" title="Proposition 10.4-1 (縮小写像の連続性)">
                <p>縮小写像 <InlineMath math="f: X \to X" /> は連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> を縮小の定数とする。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="d(x, y) < \varepsilon" /> ならば <InlineMath math="d(f(x), f(y)) \leq k\, d(x, y) < \varepsilon" /> である（<InlineMath math="k < 1" /> による）。よって <InlineMath math="f" /> は（一様）連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">バナッハの不動点定理</h2>

            <p>
                完備性の助けを借りることで、縮小写像が持つ驚くべき性質が導かれます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.4-1 (バナッハの不動点定理)">
                <p>
                    空でない完備距離空間 <InlineMath math="X" /> 上の縮小写像 <InlineMath math="f" /> は、
                    ただ一つの<strong>不動点 (Fixed point)</strong> を持つ。
                </p>
                <p className="mt-4">
                    （すなわち、 <InlineMath math="f(x) = x" /> を満たす <InlineMath math="x \in X" /> が唯一存在する）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(存在) <InlineMath math="x_0 \in X" /> を任意にとり、<InlineMath math="x_{n+1} = f(x_n)" /> と定める。<InlineMath math="d(x_{n+1}, x_n) = d(f(x_n), f(x_{n-1})) \leq k\, d(x_n, x_{n-1})" /> であるから、繰り返し適用して</p>
                <BlockMath math="d(x_{n+1}, x_n) \leq k^n d(x_1, x_0)" />
                <p className="mt-2">を得る。<InlineMath math="m > n" /> に対し、三角不等式より</p>
                <BlockMath math="\begin{aligned} d(x_m, x_n) &\leq \sum_{i=n}^{m-1} d(x_{i+1}, x_i) \\ &\leq \sum_{i=n}^{m-1} k^i\, d(x_1, x_0) \\ &\leq \frac{k^n}{1 - k}\, d(x_1, x_0) \end{aligned}" />
                <p className="mt-2">が成り立つ。<InlineMath math="k < 1" /> なので右辺は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束し、<InlineMath math="\{x_n\}" /> はコーシー列である。<InlineMath math="X" /> は完備なので、<InlineMath math="x = \lim x_n" /> が存在する。Proposition 10.4-1 より <InlineMath math="f" /> は連続であるから、</p>
                <BlockMath math="f(x) = \lim_{n \to \infty} f(x_n) = \lim_{n \to \infty} x_{n+1} = x" />
                <p className="mt-2">となり、<InlineMath math="x" /> は不動点である。</p>
                <p className="mt-2">(一意性) <InlineMath math="x, y" /> がともに不動点とすると、<InlineMath math="d(x, y) = d(f(x), f(y)) \leq k\, d(x, y)" /> であるから <InlineMath math="(1 - k)\, d(x, y) \leq 0" /> となる。<InlineMath math="1 - k > 0" /> なので <InlineMath math="d(x, y) = 0" />、すなわち <InlineMath math="x = y" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 10.4-1" caption={<>バナッハの不動点定理。反復 <InlineMath math="x_{n+1}=f(x_n)" /> は、不動点 <InlineMath math="x^*" /> に収束する。</>}>
                <Fig10_4_1 />
            </Figure>

            <p>
                定理の証明は、不動点が逐次近似 <InlineMath math="x_{n+1} = f(x_n)" /> の極限として得られることを示しています。同じ議論から、近似の誤差も評価できます。
            </p>

            <ContentBox type="corollary" title="Corollary 10.4-1 (逐次近似の誤差評価)">
                <p>Theorem 10.4-1 の記号で、不動点を <InlineMath math="x^*" /> とすると、任意の <InlineMath math="n \geq 0" /> について</p>
                <BlockMath math="d(x_n, x^*) \leq \frac{k^n}{1 - k}\, d(x_1, x_0)" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 10.4-1 の証明で得た評価 <InlineMath math="d(x_m, x_n) \leq \frac{k^n}{1 - k}\, d(x_1, x_0)" /> <InlineMath math="(m > n)" /> において、<InlineMath math="m \to \infty" /> とすると <InlineMath math="x_m \to x^*" /> であり、距離関数は連続であるから <InlineMath math="d(x^*, x_n) \leq \frac{k^n}{1 - k}\, d(x_1, x_0)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な方程式に定理を適用して、不動点の存在と一意性を確かめます。完備性と縮小性は、どちらも必要な仮定です。
            </p>

            <ContentBox type="example" title={<span>Example 10.4-2 (方程式 <InlineMath math="\cos x = x" />)</span>}>
                <p><InlineMath math="X = [0, 1]" /> は <InlineMath math="\mathbb{R}" /> の閉集合なので完備である（Theorem 10.2-1、Proposition 10.1-3）。<InlineMath math="f(x) = \cos x" /> は <InlineMath math="[0, 1]" /> を <InlineMath math="[\cos 1, 1] \subset [0, 1]" /> に写す。平均値の定理より、<InlineMath math="x, y \in [0, 1]" /> に対して <InlineMath math="|\cos x - \cos y| = |\sin \xi|\, |x - y|" /> となる <InlineMath math="\xi \in (0, 1)" /> があり、<InlineMath math="\sin" /> は <InlineMath math="[0, 1]" /> で増加するので <InlineMath math="|\sin \xi| \leq \sin 1 < 1" /> である。したがって <InlineMath math="f" /> は縮小写像であり、<InlineMath math="\cos x = x" /> は <InlineMath math="[0, 1]" /> にただ一つの解をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-3 (平方根の逐次計算)">
                <p><InlineMath math="X = [1, 2]" /> 上で <InlineMath math="f(x) = \dfrac{x}{2} + \dfrac{1}{x}" /> を考える。<InlineMath math="f" /> は <InlineMath math="x > 0" /> で凸（<InlineMath math="f''(x) = 2/x^3 > 0" />）であり、相加・相乗平均の不等式より <InlineMath math="f(x) \geq 2\sqrt{\frac{1}{2}} = \sqrt{2}" /> である。また <InlineMath math="f(1) = f(2) = 3/2" /> であるから、<InlineMath math="f([1, 2]) \subset [\sqrt{2}, 3/2] \subset [1, 2]" /> となる。さらに <InlineMath math="f'(x) = \frac{1}{2} - \frac{1}{x^2} \in [-\frac{1}{2}, \frac{1}{4}]" /> であるから、平均値の定理により <InlineMath math="f" /> は <InlineMath math="k = 1/2" /> の縮小写像である。不動点は <InlineMath math="\frac{x}{2} + \frac{1}{x} = x" />、すなわち <InlineMath math="x^2 = 2" /> の解 <InlineMath math="x = \sqrt{2}" /> であり、逐次近似 <InlineMath math="x_{n+1} = x_n/2 + 1/x_n" /> は <InlineMath math="\sqrt{2}" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-4 (完備性が必要な例)">
                <p><InlineMath math="X = (0, 1]" /> に通常の距離を与え、<InlineMath math="f(x) = x/2" /> とする。<InlineMath math="f" /> は <InlineMath math="k = 1/2" /> の縮小写像で、<InlineMath math="X" /> から <InlineMath math="X" /> への写像であるが、<InlineMath math="f(x) = x" /> の解は <InlineMath math="x = 0 \notin X" /> のみであり、不動点をもたない。これは <InlineMath math="(0, 1]" /> が完備でない（Example 10.1-4 と同様に、<InlineMath math="1/n" /> がコーシー列で <InlineMath math="X" /> に極限をもたない）ことによる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用：微分方程式の解の存在</h2>

            <p>
                この定理は、多くの「解の存在証明」の裏方として活躍しています。次の備考では、微分積分学で学ぶ導関数と定積分を使います。必要なのは、連続関数 <InlineMath math="g" /> に対して <InlineMath math="\displaystyle G(x) = \int_{x_0}^{x} g(t)\, dt" /> とおくと <InlineMath math="G'(x) = g(x)" /> となること（微分積分学の基本定理）と、導関数が恒等的に <InlineMath math="0" /> の関数は定数であること（平均値の定理）です。この事実から、微分方程式 <InlineMath math="y' = F(x, y)" /> と初期条件 <InlineMath math="y(x_0) = y_0" /> の組を、積分を使った1つの等式に書き直せます。なじみがなければ、ここは読み飛ばしても以後の内容には影響しません。
            </p>


            <ContentBox type="remark" title="ピカールの逐次近似法">
                <p>微分方程式 <InlineMath math="y' = F(x, y)" />、<InlineMath math="y(x_0) = y_0" /> の解を求める問題は、積分方程式</p>
                <BlockMath math="y(x) = y_0 + \int_{x_0}^{x} F(t, y(t))\, dt" />
                <p className="mt-2">の解を求める問題と同値です。右辺を <InlineMath math="y" /> から新しい関数への写像 <InlineMath math="T" /> とみなすと、解は <InlineMath math="T" /> の不動点です。</p>
                <p className="mt-2"><InlineMath math="F" /> が <InlineMath math="y" /> について定数 <InlineMath math="L" /> のリプシッツ連続性（<InlineMath math="|F(x, y) - F(x, y')| \leq L |y - y'|" />）をもつとき、<InlineMath math="x_0" /> のまわりの十分短い区間 <InlineMath math="[x_0 - h, x_0 + h]" />（<InlineMath math="hL < 1" /> となるようにとる）上の連続関数の空間に一様距離を与えると、<InlineMath math="T" /> は縮小写像になります。Theorem 10.2-2 によりこの空間（の適切な閉部分集合）は完備なので、Theorem 10.4-1 により解が唯一存在することが従います。これが解の存在と一意性に関する<b>ピカール＝リンデレーフの定理</b>の証明の骨格であり、逐次近似 <InlineMath math="y_{n+1} = T(y_n)" /> を <b>ピカールの逐次近似法</b> といいます。詳しい証明は、微分方程式論で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「バナッハの不動点定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §10.5 では「距離空間のコンパクト性と全有界性」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>縮小写像</strong>：点同士を確実に近づける写像。</li>
                    <li><strong>不動点定理</strong>：完備空間での縮小写像は、必ず「変化しない一点」を持つ。</li>
                    <li><strong>実用性</strong>：方程式の解を逐次近似（計算を繰り返す）によって求められるという保証を与えている。</li>
                    <li>誤差評価：逐次近似の誤差は <InlineMath math="k^n/(1-k)" /> の割合で小さくなる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
