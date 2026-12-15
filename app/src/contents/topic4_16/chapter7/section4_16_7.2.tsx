import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RothTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">リウヴィルの定理の指数 <InlineMath math="d" /> は、最良ではありません。指数を下げる研究は、トゥエ、ジーゲル、ダイソンと続き、1955年にロスが最良の値 <InlineMath math="2" /> に到達しました。指数の改良は、そのまま、ある種の方程式の整数解が有限個であることを意味します。この節では、定理の主張と、その応用を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロスの定理</h2>

            <p className="leading-relaxed">主張は、次数によらず、指数が <InlineMath math="2" /> をわずかでも超えると、良い近似は有限個だというものです。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ロスの定理)">
                <p><InlineMath math="\alpha" /> を実の代数的無理数とし、<InlineMath math="\varepsilon > 0" /> とする。次の不等式を満たす有理数 <InlineMath math="p/q" />（<InlineMath math="q > 0" />）は有限個である。</p>
                <BlockMath math="\left| \alpha - \frac{p}{q} \right| < \frac{1}{q^{2 + \varepsilon}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。無限個の解があると仮定する。分母が急速に大きくなる解を多数選ぶ。<InlineMath math="\alpha" /> で高い位数で零になる、整数係数の多変数の多項式を、鳩の巣原理による補題で作る。選んだ有理数の点でも、この多項式の零の位数が高くなることが、値が整数であることから分かる。ところがロスの補題は、分母が急速に大きくなる点ではそのような高い位数は起こらないと述べる。これは矛盾である。補助多項式の構成とロスの補題の証明は長いので省く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指数 <InlineMath math="2" /> は、これ以上小さくできません。</p>

            <ContentBox type="example" title="Example 7.2-1 (指数2の最良性)">
                <p>ディリクレの近似定理により、どの無理数にも <InlineMath math="|\alpha - p/q| < q^{-2}" /> の解が無限にある（2-7 整数論I の Corollary 8.3-1）。指数を <InlineMath math="2" /> より小さくはできない。</p>
            </ContentBox>

            <p className="leading-relaxed">したがって、ロスの定理は、指数に関して最良の結果です。ただし、この定理は解の個数が有限であることを示すだけで、解がどのくらい大きいかの上界は与えません。このような結果を、非有効であるといいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トゥエ方程式の有限性</h2>

            <p className="leading-relaxed">左辺が3次以上の既約な同次式の不定方程式を、トゥエ方程式といいます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (トゥエの定理)">
                <p><InlineMath math="F(x,y)" /> を整数係数の次数 <InlineMath math="d \geq 3" /> の同次式で、<InlineMath math="\mathbb{Q}" /> 上既約なものとし、<InlineMath math="m \neq 0" /> を整数とする。<InlineMath math="F(x,y) = m" /> の整数解は有限個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle F(x,y) = a \prod_{i=1}^{d} (x - \alpha_i y)" /> と分解する。既約性から <InlineMath math="\alpha_i" /> は相異なる次数 <InlineMath math="d" /> の代数的数である。<InlineMath math="|y|" /> が有界な解は有限個なので、<InlineMath math="|y|" /> が大きい解を考える。</p>
                <p className="mt-2"><InlineMath math="|x - \alpha_i y|" /> が最小の <InlineMath math="i" /> をとると、この値は <InlineMath math="|m/a|^{1/d}" /> 以下である。<InlineMath math="j \neq i" /> では <InlineMath math="|x - \alpha_j y| \geq |\alpha_i - \alpha_j| \, |y|/2" /> だから、定数 <InlineMath math="C" /> があって</p>
                <BlockMath math="\left| \alpha_i - \frac{x}{y} \right| \leq \frac{C}{|y|^d}" />
                <p className="mt-2">となる。<InlineMath math="\alpha_i" /> が実数でなければ、左辺は虚部の絶対値以上なので、<InlineMath math="|y|" /> は有界である。実数なら無理数で、<InlineMath math="d \geq 3" /> だから、大きい <InlineMath math="|y|" /> で右辺は <InlineMath math="|y|^{-5/2}" /> より小さい。Theorem 7.2-1 より、<InlineMath math="x/y" /> の値は有限個である。</p>
                <p className="mt-2"><InlineMath math="x/y = t" /> を固定すると <InlineMath math="y^d F(t, 1) = m" /> だから、<InlineMath math="y" /> も有限個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の考え方は、整数解が大きくなるほど、比が方程式の根の非常によい近似になるというものです。同次式の値が一定なので、因子のどれか1つは非常に小さくなります。小さい解が実際にある例を見ておきます。</p>

            <ContentBox type="example" title="Example 7.2-2 (3次の方程式)">
                <p><InlineMath math="x^3 - 2 y^3 = 1" /> は <InlineMath math="(1, 0)" />、<InlineMath math="(-1, -1)" /> を解にもつ。定理は、解が有限個であることを保証する。実はこの2つが解のすべてである。</p>
            </ContentBox>

            <p className="leading-relaxed">次数が <InlineMath math="2" /> の場合には、同じ結論は成り立ちません。</p>

            <ContentBox type="example" title="Example 7.2-3 (ペル方程式との違い)">
                <p><InlineMath math="x^2 - 2 y^2 = 1" /> はペル方程式で、解が無限にある。次数 <InlineMath math="2" /> では、近似の指数がちょうど限界の <InlineMath math="2" /> になるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">指数が次数より小さくなることが、有限性の理由です。次数が高いほど、解を制限する力が強くなります。</p>

            <ContentBox type="remark" title="有効な上界">
                <p>ベイカーは、対数の一次形式の下界を与える理論により、トゥエ方程式の解の大きさを、計算できる形で抑えました。これによって、具体的な方程式のすべての解を実際に決定できるようになりました。</p>
            </ContentBox>

            <p className="leading-relaxed">整数解の有限性は、曲線の上の整数点の有限性として見直せます。ジーゲルは、この結果をより一般の代数曲線に広げ、種数が <InlineMath math="1" /> 以上の曲線の整数点が有限個であることを示しました。楕円曲線の整数点が有限個であることも、その特別な場合です。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>代数的無理数の、指数 <InlineMath math="2 + \varepsilon" /> の近似は有限個である（ロスの定理）。</li>
                    <li>次数3以上の既約な同次式の方程式は、整数解が有限個である。</li>
                    <li>次数2では、ペル方程式のように解が無限にある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
