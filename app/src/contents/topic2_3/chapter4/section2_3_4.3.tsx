import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function IntermediateValueTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本節からは、連続関数の持つ大域的（区間全体に関わる）で強力な性質について証明していきます。
                その第一歩となるのが<strong>中間値の定理</strong>です。
                これは直感的には「繋がっている線（グラフ）が高さ <InlineMath math="y_1" /> から <InlineMath math="y_2" /> へ移動する場合、その途中にあるどのような高さも必ず通過する」という事実を述べています。
                一見、当たり前に思えるこの定理も、背景にある「実数の完備性（隙間がないこと）」に深く依存しており、厳密な証明には Chapter 2 で学んだ道具が不可欠です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中間値の定理</h2>

            <p>
                定理の主張を正確に定式化しましょう。関数が閉区間上の両端で異なる値をとる場合、その間のすべての値を取りうることを保証します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (中間値の定理)">
                <p>
                    関数 <InlineMath math="f" /> が閉区間 <InlineMath math="[a, b]" /> 上で連続であり、<InlineMath math="f(a) \neq f(b)" /> を満たすとする。
                    このとき、<InlineMath math="f(a)" /> と <InlineMath math="f(b)" /> の間にある任意の実数 <InlineMath math="\mu" /> に対して、
                </p>
                <BlockMath math="f(c) = \mu \quad (a < c < b)" />
                <p>
                    を満たす実数 <InlineMath math="c" /> が少なくとも1つ存在する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(a) < f(b)" /> の場合を示す（<InlineMath math="f(a) > f(b)" /> の場合は、<InlineMath math="-f" /> と <InlineMath math="-\mu" /> に適用すればよい）。<InlineMath math="f(a) < \mu < f(b)" /> とする。区間 <InlineMath math="I_1 = [a_1, b_1] = [a, b]" /> から出発して、<InlineMath math="I_n = [a_n, b_n]" /> が <InlineMath math="f(a_n) < \mu < f(b_n)" /> をみたすように、次のように区間を定める。中点 <InlineMath math="m = (a_n + b_n)/2" /> をとり、<InlineMath math="f(m) = \mu" /> ならば <InlineMath math="c = m" /> として証明を終える。<InlineMath math="f(m) < \mu" /> ならば <InlineMath math="I_{n+1} = [m, b_n]" />、<InlineMath math="f(m) > \mu" /> ならば <InlineMath math="I_{n+1} = [a_n, m]" /> とする。</p>
                <p className="mt-2">どの段階でも <InlineMath math="f(m) = \mu" /> とならない場合、閉区間の列 <InlineMath math="I_1 \supseteq I_2 \supseteq \cdots" /> が得られ、その幅は <InlineMath math="b_n - a_n = \dfrac{b - a}{2^{n-1}} \to 0" /> である。閉区間縮小法（Theorem 2.3-2）により、<InlineMath math="a_n \to c" />、<InlineMath math="b_n \to c" /> となる <InlineMath math="c \in [a, b]" /> が存在する。<InlineMath math="f" /> は <InlineMath math="c" /> で連続であるから、Proposition 4.1-1 により <InlineMath math="f(a_n) \to f(c)" />、<InlineMath math="f(b_n) \to f(c)" /> となる。<InlineMath math="f(a_n) < \mu < f(b_n)" /> の極限をとると <InlineMath math="f(c) \le \mu \le f(c)" /> となり、<InlineMath math="f(c) = \mu" /> を得る。<InlineMath math="f(a) < \mu < f(b)" /> であるから <InlineMath math="c \neq a, b" />、すなわち <InlineMath math="a < c < b" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>中間値の定理。<InlineMath math="f(a)" /> と <InlineMath math="f(b)" /> の間の値 <InlineMath math="c" /> に対し、<InlineMath math="f(\xi)=c" /> となる点 <InlineMath math="\xi" /> が存在する。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">二分法で、解を求めます。</p>

            <ContentBox type="example" title="Example 4.3-1 (方程式の解の存在と二分法)">
                <p><InlineMath math="f(x) = x^3 - x - 1" /> は連続で、<InlineMath math="f(1) = -1 < 0 < 5 = f(2)" /> であるから、<InlineMath math="[1, 2]" /> に解が存在する。二分法を実行すると、<InlineMath math="f(1.5) = 0.875 > 0" /> より <InlineMath math="[1, 1.5]" />、<InlineMath math="f(1.25) \approx -0.297 < 0" /> より <InlineMath math="[1.25, 1.5]" />、<InlineMath math="f(1.375) \approx 0.225 > 0" /> より <InlineMath math="[1.25, 1.375]" /> と区間が絞られる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (有理数上では成り立たない例)">
                <p>有理数の世界で定義された関数 <InlineMath math="f(x) = x^2 - 2" /> を考える。<InlineMath math="f(1) = -1 < 0" />、<InlineMath math="f(2) = 2 > 0" /> であるが、<InlineMath math="f(x) = 0" /> となる有理数 <InlineMath math="x" /> は存在しない（Theorem 1.1-1）。中間値の定理の証明で本質的に用いた閉区間縮小法は、実数の完備性によるものであり、有理数の範囲では成り立たない。</p>
            </ContentBox>

            <p>
                中間値の定理の証明で用いた二分法の考え方は、数値計算の基本アルゴリズムにも使われます。
            </p>


            <ContentBox type="remark" title="二分法の誤差評価">
                <p>連続関数 <InlineMath math="f" /> に対する二分法は、区間を半分にすることを繰り返す手続きです。<InlineMath math="n" /> 回の反復の後、解 <InlineMath math="c" /> は幅 <InlineMath math="\dfrac{b - a}{2^n}" /> の区間に含まれます。したがって、必要な精度 <InlineMath math="\varepsilon" /> を与えると、<InlineMath math="\dfrac{b - a}{2^n} < \varepsilon" /> となる <InlineMath math="n" /> 回の反復で解の近似値が得られます。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方程式の実数解の存在への応用</h2>

            <p>
                中間値の定理の最も直接的な応用は、代数方程式が実数解を持つかどうかの判定です。特に関数が正と負の異なる値を取る場合、その間に必ず 0 が存在するという性質を利用します。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (奇数次多項式の実数解)">
                <p>
                    実数係数の奇数次多項式は、少なくとも1つの実数解を持つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>奇数次多項式を</p>
                <BlockMath math="P(x) = a_{2m+1}x^{2m+1} + \cdots + a_1x + a_0 \quad (a_{2m+1} \neq 0)" />
                <p className="mt-2">とする。<br />
                    最高次の係数が <InlineMath math="a_{2m+1} > 0" /> の場合を考える（負の場合は <InlineMath math="-P(x)" /> を考えればよい）。</p>
                <p className="mt-4">
                    <InlineMath math="x" /> が十分に大きい正の数のとき、最高次数の項 <InlineMath math="a_{2m+1}x^{2m+1}" /> が支配的になるため、<InlineMath math="\displaystyle \lim_{x \to \infty} P(x) = \infty" /> となる。よって、ある大きな実数 <InlineMath math="b > 0" /> に対して <InlineMath math="P(b) > 0" />。<br />
                    逆に、<InlineMath math="x" /> が絶対値の大きな負の数のとき、奇数乗であるため最高次数の項は負となり <InlineMath math="\displaystyle \lim_{x \to -\infty} P(x) = -\infty" /> となる。よって、ある小さな実数 <InlineMath math="a < 0" /> に対して <InlineMath math="P(a) < 0" />。
                </p>
                <p className="mt-4">
                    多項式 <InlineMath math="P(x)" /> は連続関数であるから、閉区間 <InlineMath math="[a, b]" /> において中間値の定理を適用する。
                    <InlineMath math="P(a) < 0 < P(b)" /> であるから、<InlineMath math="P(c) = 0" /> となる実数 <InlineMath math="c \in (a, b)" /> が必ず存在する。これが実数解である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 4.3-1 から、ただちに次の系が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-2 (連続関数による区間の像)">
                <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="f" /> による像 <InlineMath math="f(I)" /> は区間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y_1 < y_2" /> を <InlineMath math="f(I)" /> の2点とし、<InlineMath math="y_1 = f(x_1)" />、<InlineMath math="y_2 = f(x_2)" /> とする。<InlineMath math="y_1 < \mu < y_2" /> をみたす任意の <InlineMath math="\mu" /> に対して、<InlineMath math="x_1" /> と <InlineMath math="x_2" /> の間の閉区間は <InlineMath math="I" /> に含まれ、そこで中間値の定理を適用すれば <InlineMath math="f(c) = \mu" /> となる <InlineMath math="c" /> が存在する。したがって <InlineMath math="\mu \in f(I)" /> であり、<InlineMath math="f(I)" /> は区間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 4.3-2 から、ただちに次の系が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-3 (不動点定理)">
                <p>連続関数 <InlineMath math="f: [a, b] \to [a, b]" /> は不動点、すなわち <InlineMath math="f(x) = x" /> となる <InlineMath math="x \in [a, b]" /> を持つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x) = f(x) - x" /> とおく。<InlineMath math="g(a) = f(a) - a \ge 0" />、<InlineMath math="g(b) = f(b) - b \le 0" /> である。<InlineMath math="g(a) = 0" /> または <InlineMath math="g(b) = 0" /> ならば、<InlineMath math="a" /> または <InlineMath math="b" /> が不動点である。そうでなければ <InlineMath math="g(a) > 0 > g(b)" /> であり、中間値の定理により <InlineMath math="g(c) = 0" /> となる <InlineMath math="c \in (a, b)" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 4.3-3 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (不動点の存在)">
                <p><InlineMath math="f(x) = \cos x" /> は <InlineMath math="[0, 1]" /> を <InlineMath math="[\cos 1, 1] \subseteq [0, 1]" />（<InlineMath math="\cos 1 \approx 0.540" />）に写す連続関数であるから、不動点定理により <InlineMath math="\cos x = x" /> をみたす <InlineMath math="x \in [0, 1]" /> が存在する。</p>
            </ContentBox>

            <p>
                中間値の定理が連結性という位相的な性質に深く関わることを補足しておきます。
            </p>

            <ContentBox type="remark" title="完備性と連結性">
                <p>中間値の定理の本質は、連続関数が値を「飛び越えない」ことにあり、これは実数の区間が「つながっている」こと（連結性）に由来します。この考え方は位相空間論で、連結空間の概念として一般化されます。</p>
            </ContentBox>

            <p>
                方程式を代数的に解の公式などを用いて解けない場合であっても、解析学の中間値の定理を用いることで、解の<strong>存在</strong>を確実に証明することができます。このように、存在定理は解析学における強力な武器の一つとなります。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>中間値の定理は、閉区間上の連続関数が両端の間のすべての値をとることを保証する。</li>
                    <li>厳密な証明には、区間縮小法という実数の完備性に基づく方法を用いるのが一般的かつ構成的である。</li>
                    <li>応用として、方程式（特に奇数次多項式のゼロ点）の実数解の存在証明に用いられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
