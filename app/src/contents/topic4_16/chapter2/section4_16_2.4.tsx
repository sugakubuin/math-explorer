import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4165 } from '../figures/Figures';

export default function QuadraticFieldPrimes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ガウス整数の環 <InlineMath math="\mathbb{Z}[i]" /> では、<InlineMath math="5 = (2+i)(2-i)" /> のように、素数がさらに分解することがあります。どの素数が分解し、どの素数が分解しないかには、はっきりした規則があります。この節では、一般の二次体でこの問題を考えます。答えは平方剰余記号で与えられ、相互法則のおかげで、素数の合同条件に翻訳できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次体の整数環</h2>

            <p className="leading-relaxed">二次体は、有理数に平方根を1つ添加した体です。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (二次体とノルム)">
                <p><InlineMath math="d \neq 0, 1" /> を平方因子をもたない整数とする。体 <InlineMath math="K = \mathbb{Q}(\sqrt{d})" /> を<b>二次体</b>（quadratic field）という。<InlineMath math="\alpha = a + b\sqrt{d}" /> の<b>トレース</b>と<b>ノルム</b>を次で定める。</p>
                <BlockMath math="\mathrm{Tr}\, \alpha = 2a, \quad N \alpha = a^2 - d b^2" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (ガウス数体の元)">
                <p><InlineMath math="d = -1" /> の <InlineMath math="K = \mathbb{Q}(i)" /> で、<InlineMath math="\alpha = 2 + i" /> は <InlineMath math="\mathrm{Tr}\, \alpha = 4" />、<InlineMath math="N \alpha = 5" /> である。<InlineMath math="\alpha" /> は <InlineMath math="x^2 - 4x + 5 = 0" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">体の中で、通常の整数の役割を果たす元を定めます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (代数的整数と整数環)">
                <p>整数を係数とするモニック多項式の根である複素数を<b>代数的整数</b>（algebraic integer）という。<InlineMath math="K" /> に属する代数的整数の全体を <InlineMath math="O_K" /> と書き、<InlineMath math="K" /> の<b>整数環</b>（ring of integers）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (黄金比)">
                <p><InlineMath math="\omega = (1 + \sqrt{5})/2" /> は <InlineMath math="x^2 - x - 1 = 0" /> の根だから代数的整数である。分母に <InlineMath math="2" /> があっても、整数の仲間である。</p>
            </ContentBox>

            <p className="leading-relaxed">黄金比の例のように、整数環は <InlineMath math="\mathbb{Z}[\sqrt{d}]" /> より大きいことがあります。どちらになるかは、<InlineMath math="d" /> を4で割った余りで決まります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (二次体の整数環)">
                <p><InlineMath math="d \equiv 1 \pmod 4" /> のとき <InlineMath math="\omega = (1+\sqrt{d})/2" />、そうでないとき <InlineMath math="\omega = \sqrt{d}" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="O_K = \mathbb{Z} + \mathbb{Z} \omega" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha = a + b\sqrt{d}" />（<InlineMath math="b \neq 0" />）の最小多項式は <InlineMath math="x^2 - 2a x + N\alpha" /> である。<InlineMath math="\alpha" /> が代数的整数ならば、整数係数のモニック多項式の有理係数のモニック因子は整数係数だから（3-9 環論 の Theorem 8.2-1）、<InlineMath math="2a" /> と <InlineMath math="N\alpha" /> は整数である。逆にこのとき <InlineMath math="\alpha" /> は代数的整数である。</p>
                <p className="mt-2"><InlineMath math="s = 2a" /> とすると <InlineMath math="s^2 - d(2b)^2 = 4 N\alpha" /> だから <InlineMath math="d (2b)^2" /> は整数で、<InlineMath math="d" /> は平方因子をもたないので <InlineMath math="t = 2b" /> も整数である。条件は <InlineMath math="s^2 \equiv d t^2 \pmod 4" /> である。</p>
                <p className="mt-2"><InlineMath math="d \equiv 1" /> のときは <InlineMath math="s \equiv t \pmod 2" /> が条件で、<InlineMath math="\alpha = (s - t)/2 + t \omega" /> である。<InlineMath math="d \equiv 2, 3" /> のときは、平方が <InlineMath math="0, 1" /> しかないので <InlineMath math="s, t" /> はともに偶数で、<InlineMath math="a, b" /> は整数である。<InlineMath math="b = 0" /> の場合は、有理数の代数的整数が整数であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整数環が決まると、その中で素数がどのように分かれるかを問うことができます。分母をもつ元が整数に含まれるかどうかで、素数2の扱いが変わる点に注意してください。具体的な2つの体で、整数環を書き下します。</p>

            <ContentBox type="example" title="Example 2.4-3 (整数環の例)">
                <p><InlineMath math="d = -3 \equiv 1" /> では <InlineMath math="\omega = (1 + \sqrt{-3})/2" /> で、<InlineMath math="\omega^2 = \omega - 1" /> である。<InlineMath math="d = -5 \equiv 3" /> では <InlineMath math="O_K = \mathbb{Z}[\sqrt{-5}]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">整数環が分かったので、次は素数の振る舞いを調べます。通常の整数の素数は、より大きな整数環の中では、もはや素数とは限りません。分かれ方を分類するには、元の分解よりもイデアルの分解を考える方が、例外なく記述できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数の分解とルジャンドル記号</h2>

            <p className="leading-relaxed">素数 <InlineMath math="p" /> が <InlineMath math="O_K" /> でどう分解するかは、剰余環 <InlineMath math="O_K / p O_K" /> の構造に現れます。イデアルの言葉で3つの型を定めます。</p>

            <ContentBox type="definition" title="Definition 2.4-3 (分解の型)">
                <p>素数 <InlineMath math="p" /> について、<InlineMath math="p O_K" /> が相異なる2つの素イデアルの積のとき <InlineMath math="p" /> は<b>分解する</b>（split）、<InlineMath math="p O_K" /> 自身が素イデアルのとき <InlineMath math="p" /> は<b>惰性する</b>（inert）、素イデアルの2乗のとき <InlineMath math="p" /> は<b>分岐する</b>（ramified）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-4 (ガウス整数の素数)">
                <p><InlineMath math="\mathbb{Z}[i]" /> では <InlineMath math="(5) = (2+i)(2-i)" /> で <InlineMath math="5" /> は分解し、<InlineMath math="3" /> は素元なので惰性する。<InlineMath math="2 = -i (1+i)^2" /> だから <InlineMath math="(2) = (1+i)^2" /> で <InlineMath math="2" /> は分岐する。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>ガウス整数の格子と、素数 <InlineMath math="5" />、<InlineMath math="3" />、<InlineMath math="2" /> の因子。<InlineMath math="5" /> は2つの共役な素元に分かれ、<InlineMath math="3" /> はそのまま、<InlineMath math="2" /> は1つの素元の2乗の単数倍になる。</>}>
                <Fig4165 />
            </Figure>

            <p className="leading-relaxed">すべての素数は、この3つの型のちょうど1つになります。どの型になるかは次の定理で決まります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (素数の分解法則)">
                <p>(1) 奇素数 <InlineMath math="p \nmid d" /> は、<InlineMath math="\displaystyle \left( \frac{d}{p} \right) = 1" /> ならば分解し、<InlineMath math="-1" /> ならば惰性する。</p>
                <p className="mt-2">(2) <InlineMath math="p \mid d" /> ならば <InlineMath math="p" /> は分岐する。</p>
                <p className="mt-2">(3) <InlineMath math="p = 2" /> は、<InlineMath math="d \equiv 2, 3 \pmod 4" /> ならば分岐し、<InlineMath math="d \equiv 1 \pmod 8" /> ならば分解し、<InlineMath math="d \equiv 5 \pmod 8" /> ならば惰性する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x)" /> を <InlineMath math="\omega" /> の最小多項式とすると、Theorem 2.4-1 より <InlineMath math="O_K / p O_K \cong \mathbb{F}_p[x]/(f)" /> である。<InlineMath math="f" /> の判別式は <InlineMath math="d" /> または <InlineMath math="4d" /> である。</p>
                <p className="mt-2"><InlineMath math="f" /> が法 <InlineMath math="p" /> で相異なる2根をもてば、剰余環は中国剰余定理（3-9 環論 の Theorem 2.6-2）から <InlineMath math="\mathbb{F}_p \times \mathbb{F}_p" /> となる。<InlineMath math="p O_K" /> を含む素イデアルは2つで、その積は共通部分 <InlineMath math="p O_K" /> に一致するので、分解する。<InlineMath math="f" /> が既約ならば剰余環は体なので、惰性する。</p>
                <p className="mt-2">奇素数 <InlineMath math="p \nmid d" /> では、平方完成により、<InlineMath math="f" /> の根の有無は <InlineMath math="d" /> が法 <InlineMath math="p" /> の平方かどうかと同じである。これで (1) を得る。<InlineMath math="p = 2" />、<InlineMath math="d \equiv 1 \pmod 4" /> では <InlineMath math="f = x^2 - x - (d-1)/4" /> で、<InlineMath math="d \equiv 1 \pmod 8" /> なら <InlineMath math="x(x-1)" />、<InlineMath math="d \equiv 5" /> なら既約な <InlineMath math="x^2 + x + 1" /> になる。</p>
                <p className="mt-2">残りの場合は <InlineMath math="f \equiv (x - r)^2 \pmod p" /> である。<InlineMath math="P = (p, \omega - r)" /> は素イデアルで、<InlineMath math="(\omega - r)^2 \in p O_K" /> だから <InlineMath math="P^2 \subset p O_K" /> である。<InlineMath math="f(x) = (x-r)^2 + p (\alpha x + \beta)" /> と書くと、<InlineMath math="u = \alpha r + \beta = f(r)/p" /> である。平方因子がないことから、どの場合も <InlineMath math="r" /> をうまくとれば <InlineMath math="p \nmid u" /> となる。<InlineMath math="(\omega - r)^2 = -p (\alpha (\omega - r) + u)" /> より <InlineMath math="pu \in P^2" /> である。<InlineMath math="p^2 \in P^2" /> と合わせて <InlineMath math="p \in P^2" /> を得る。よって <InlineMath math="P^2 = p O_K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理と相互法則を合わせると、分解するかどうかは、<InlineMath math="p" /> を <InlineMath math="4d" /> の約数で割った余りで決まります。</p>

            <ContentBox type="example" title="Example 2.4-5 (二次体の素数の分解)">
                <p><InlineMath math="K = \mathbb{Q}(\sqrt{-3})" /> では、<InlineMath math="3" /> は分岐し、<InlineMath math="2" /> は <InlineMath math="d = -3 \equiv 5 \pmod 8" /> だから惰性する。<InlineMath math="p \neq 2, 3" /> は、Proposition 2.1-2 より <InlineMath math="p \equiv 1 \pmod 3" /> なら分解し、<InlineMath math="p \equiv 2" /> なら惰性する。</p>
            </ContentBox>

            <p className="leading-relaxed">分解の型を知ることは、ノルムの形の方程式が解けるかどうかを調べる手がかりになります。第6章の二次形式の話とも深く関係します。</p>

            <ContentBox type="remark" title="類体論への道">
                <p>二次体での分解が合同条件で決まるという事実は、アーベル拡大の体で素数の分解が合同条件で決まるという、類体論の最も簡単な場合です。一般のアーベルでない拡大では、合同条件だけでは記述できず、保型形式などの理論が現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">二次体の整数環では、一般には素因数分解の一意性が成り立ちません。一意性を回復するのが、素数の代わりに素イデアルを考える方法です。この節の分解法則は、その素イデアルを具体的に記述する最初の一歩になっています。次の章では、個々の素数の振る舞いから離れて、素数全体の分布を調べます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次体の整数環は、<InlineMath math="d \equiv 1 \pmod 4" /> で <InlineMath math="\mathbb{Z}[(1+\sqrt{d})/2]" />、他は <InlineMath math="\mathbb{Z}[\sqrt{d}]" /> である。</li>
                    <li>素数は、分解・惰性・分岐のいずれかになる。</li>
                    <li>奇素数の型は、<InlineMath math="d" /> のルジャンドル記号で決まる（Theorem 2.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
