import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_5_1 } from '../figures/Figures';

export default function PythagoreanTriples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">直角三角形の3辺がすべて整数になる組は、どれだけあるでしょうか。本節では、そのすべてを式で書き下します。さらに、同じ分類を使う「無限降下法」で、4次の不定方程式に解がないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始ピタゴラス数の分類</h2>
            <p className="leading-relaxed">共通因数を持つ解は、より小さい解の定数倍です。本質的な解に注目します。</p>

            <ContentBox type="definition" title="Definition 9.5-1 (ピタゴラス数)">
                <p><InlineMath math="x^2 + y^2 = z^2" /> を満たす正の整数の組 <InlineMath math="(x, y, z)" /> を<b>ピタゴラス数（Pythagorean triple、ピタゴラスの三つ組）</b>という。<InlineMath math="\gcd(x, y, z) = 1" /> のものを<b>原始ピタゴラス数（primitive Pythagorean triple）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.5-1 (小さい解)">
                <p><InlineMath math="(3, 4, 5)" />、<InlineMath math="(5, 12, 13)" /> は原始ピタゴラス数である。<InlineMath math="(6, 8, 10)" /> は <InlineMath math="(3, 4, 5)" /> の2倍で、原始的でない。</p>
            </ContentBox>
            <p className="leading-relaxed">原始ピタゴラス数では、<InlineMath math="x, y" /> の一方が偶数で他方が奇数です。両方偶数なら原始的でなく、両方奇数なら <InlineMath math="x^2 + y^2 \equiv 2 \pmod{4}" /> となって平方数にならないからです。</p>

            <ContentBox type="theorem" title="Theorem 9.5-1 (原始ピタゴラス数の分類)">
                <p><InlineMath math="y" /> が偶数の原始ピタゴラス数は、次の形に一通りに表される。ここで <InlineMath math="m > n \geq 1" />、<InlineMath math="\gcd(m, n) = 1" />、<InlineMath math="m, n" /> の偶奇は異なる。</p>
                <BlockMath math="\begin{aligned} x &= m^2 - n^2, \\ y &= 2mn, \\ z &= m^2 + n^2 \end{aligned}" />
                <p>逆に、この条件を満たす <InlineMath math="m, n" /> は原始ピタゴラス数を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y^2 = (z - x)(z + x)" /> で、<InlineMath math="x, z" /> はともに奇数である。<InlineMath math="u = (z + x)/2" />、<InlineMath math="v = (z - x)/2" /> とおくと <InlineMath math="uv = (y/2)^2" /> である。<InlineMath math="u, v" /> の公約数は <InlineMath math="u + v = z" /> と <InlineMath math="u - v = x" /> を割り切るので、<InlineMath math="\gcd(u, v) = 1" /> である。互いに素な2数の積が平方数ならば、素因数の指数を比べて、各々が平方数である。<InlineMath math="u = m^2" />、<InlineMath math="v = n^2" /> とすれば主張の式を得る。<InlineMath math="z" /> が奇数なので <InlineMath math="m, n" /> の偶奇は異なる。<InlineMath math="m^2, n^2" /> は <InlineMath math="x, z" /> から定まるので表し方は一通りである。</p>
                <p>逆に、式が方程式を満たすことは展開すればわかる。素数 <InlineMath math="p" /> が <InlineMath math="x, z" /> を割ると、<InlineMath math="2m^2" /> と <InlineMath math="2n^2" /> を割る。<InlineMath math="x" /> は奇数なので <InlineMath math="p \neq 2" /> であり、<InlineMath math="p" /> は <InlineMath math="m, n" /> を割る。これは互いに素に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、解を漏れなく生成できます。</p>

            <ContentBox type="example" title="Example 9.5-2 (解の生成)">
                <p><InlineMath math="(m, n) = (2, 1), (3, 2), (4, 1), (4, 3)" /> から、<InlineMath math="(3, 4, 5)" />、<InlineMath math="(5, 12, 13)" />、<InlineMath math="(15, 8, 17)" />、<InlineMath math="(7, 24, 25)" /> が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限降下法</h2>
            <p className="leading-relaxed">解があると仮定し、より小さい解を作ります。正の整数は無限には小さくなれないので、矛盾します。これが<b>無限降下法（method of infinite descent）</b>です。</p>

            <ContentBox type="theorem" title="Theorem 9.5-2 (4次のフェルマー方程式)">
                <p><InlineMath math="x^4 + y^4 = z^2" /> を満たす正の整数の組は存在しない。特に <InlineMath math="x^4 + y^4 = w^4" /> も正の整数解をもたない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>解があるとし、<InlineMath math="z" /> が最小のものをとる。最小性から <InlineMath math="\gcd(x, y) = 1" /> である。<InlineMath math="(x^2, y^2, z)" /> は原始ピタゴラス数なので、<InlineMath math="y" /> を偶数として、Theorem 9.5-1 より次のように書ける。</p>
                <BlockMath math="\begin{aligned} x^2 &= m^2 - n^2, \\ y^2 &= 2mn, \quad z = m^2 + n^2 \end{aligned}" />
                <p><InlineMath math="x^2 + n^2 = m^2" /> より、<InlineMath math="(x, n, m)" /> も原始ピタゴラス数である。<InlineMath math="x" /> は奇数なので <InlineMath math="n" /> は偶数で、<InlineMath math="x = s^2 - t^2" />、<InlineMath math="n = 2st" />、<InlineMath math="m = s^2 + t^2" />（<InlineMath math="\gcd(s, t) = 1" />）と書ける。</p>
                <p><InlineMath math="y^2 = 2mn" /> より <InlineMath math="(y/2)^2 = m s t" /> である。<InlineMath math="m, s, t" /> は2つずつ互いに素なので、それぞれ平方数である。<InlineMath math="s = a^2" />、<InlineMath math="t = b^2" />、<InlineMath math="m = c^2" /> とすると <InlineMath math="a^4 + b^4 = c^2" /> となる。<InlineMath math="c \leq c^2 = m < m^2 + n^2 = z" /> なので、より小さい解が得られた。これは最小性に反する。</p>
                <p>後半は <InlineMath math="z = w^2" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">フェルマーの最終定理の指数 <InlineMath math="4" /> の場合が、これで証明されました。</p>

            <ContentBox type="remark" title="単位円の有理点">
                <p><InlineMath math="x^2 + y^2 = z^2" /> の解は、単位円上の有理点 <InlineMath math="(x/z, y/z)" /> に対応します。点 <InlineMath math="(-1, 0)" /> を通る傾き <InlineMath math="n/m" /> の直線と円との交点を計算しても、同じ公式が得られます。曲線の有理点を幾何学的に調べるこの考え方は、楕円曲線の研究へと発展します。2つの平方数の和で表せる整数の問題は、より進んだ整数論で扱います。</p>
            </ContentBox>

            <Figure label="Figure 9.5-1" caption={<>単位円上の有理点。点 <InlineMath math="(-1,0)" /> を通る傾き <InlineMath math="t" /> の直線と円の交点から、有理点が得られる。</>}>
                <Fig9_5_1 />
            </Figure>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原始ピタゴラス数は <InlineMath math="(m^2 - n^2, 2mn, m^2 + n^2)" /> の形に限る。</li>
                    <li><InlineMath math="m, n" /> は互いに素で、偶奇が異なる。</li>
                    <li>無限降下法により、<InlineMath math="x^4 + y^4 = z^2" /> には正の整数解がない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
