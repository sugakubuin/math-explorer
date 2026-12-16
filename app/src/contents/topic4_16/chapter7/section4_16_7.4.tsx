import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41614 } from '../figures/Figures';

export default function LindemannWeierstrass() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">円周率 <InlineMath math="\pi" /> が超越数であることは、1882年にリンデマンが証明しました。これによって、古代ギリシャから2000年以上も未解決だった、円と同じ面積の正方形を作図するという問題が、不可能だと確定しました。鍵になるのは、エルミートの定理を大きく広げた、指数関数の一次独立性の定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リンデマン＝ワイエルシュトラスの定理</h2>

            <p className="leading-relaxed">定理は、相異なる代数的数の指数は、代数的数の係数で一次独立だと述べます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (リンデマン・ワイエルシュトラスの定理)">
                <p><InlineMath math="\alpha_1, \ldots, \alpha_n" /> を相異なる代数的数、<InlineMath math="\beta_1, \ldots, \beta_n" /> を <InlineMath math="0" /> でない代数的数とする。このとき次が成り立つ。</p>
                <BlockMath math="\beta_1 e^{\alpha_1} + \cdots + \beta_n e^{\alpha_n} \neq 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。和が <InlineMath math="0" /> だと仮定する。係数と指数のすべての共役にわたる積をとることで、整数の係数をもち、指数の組が共役で閉じている場合に帰着する。次に、各 <InlineMath math="\alpha_k" /> に対して、<InlineMath math="e" /> の超越性の証明と同様の積分を、<InlineMath math="\alpha_i" /> を根にもつ多項式から作る。素数 <InlineMath math="p" /> を大きくとると、共役全体の積は、<InlineMath math="0" /> でない整数で <InlineMath math="(p-1)!" /> の冪で割れるので大きい。一方、積分の評価から指数的にしか増えないので矛盾する。対称式の整数性の細部は長いので省く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、多くの超越性の結果を一度に含みます。</p>

            <ContentBox type="example" title="Example 7.4-1 (指数と対数)">
                <p><InlineMath math="e = e^1" />、<InlineMath math="e^{\sqrt{2}}" /> は超越数である。また <InlineMath math="\log 2" /> は超越数である。代数的なら、<InlineMath math="e^{\log 2} = 2" /> が超越数になってしまうからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円周率の超越性と円積問題</h2>

            <p className="leading-relaxed">定理を特別な場合に適用すると、円周率の超越性が得られます。</p>

            <ContentBox type="corollary" title="Corollary 7.4-1 (指数と円周率の超越性)">
                <p>(1) <InlineMath math="\alpha \neq 0" /> が代数的数ならば、<InlineMath math="e^{\alpha}" /> は超越数である。</p>
                <p className="mt-2">(2) <InlineMath math="\pi" /> は超越数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\beta = e^{\alpha}" /> が代数的とすると、<InlineMath math="1 \cdot e^{\alpha} + (-\beta) e^{0} = 0" /> となり、Theorem 7.4-1 に反する。</p>
                <p className="mt-2">(2) <InlineMath math="\pi" /> が代数的なら、<InlineMath math="i \pi" /> も代数的で <InlineMath math="0" /> でない。(1) より <InlineMath math="e^{i\pi}" /> は超越数である。しかし <InlineMath math="e^{i\pi} = -1" /> は代数的だから矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周率の証明で使ったオイラーの等式は、超越的な数 <InlineMath math="\pi" /> を、指数関数を通して代数的な数 <InlineMath math="-1" /> に結びつけています。定理は、<InlineMath math="0" /> でない代数的数の指数が代数的になれないことを主張するので、指数の側が代数的でないと結論できます。同じ系から、ほかの数の超越性も分かります。</p>

            <ContentBox type="example" title="Example 7.4-2 (円周率に関連する数)">
                <p><InlineMath math="\sqrt{\pi}" /> と <InlineMath math="\pi^2" /> は超越数である。<InlineMath math="\sqrt{\pi}" /> が代数的なら、2乗の <InlineMath math="\pi" /> も代数的になる。<InlineMath math="\pi^2" /> が代数的なら、その平方根 <InlineMath math="\pi" /> も代数的になる。</p>
            </ContentBox>

            <p className="leading-relaxed">作図できる長さは、代数的な数に限られます。そこから次の結論が出ます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (円積問題の不可能性)">
                <p>定木とコンパスによって、半径 <InlineMath math="1" /> の円と同じ面積をもつ正方形は作図できない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正方形の1辺の長さは <InlineMath math="\sqrt{\pi}" /> である。作図可能な数は代数的数である（3-10 体論I の Theorem 1.4-1）。<InlineMath math="\sqrt{\pi}" /> が作図可能なら代数的で、<InlineMath math="\pi" /> も代数的になり、Corollary 7.4-1 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">作図の操作は、直線と円の交点を求めることの繰り返しで、座標は1次方程式か2次方程式を解いて得られます。そのため、作図できる長さは代数的数に限られます。超越数の長さは、どれほど手順を重ねても現れません。ただし、近い値は作図できます。</p>

            <ContentBox type="example" title="Example 7.4-3 (近似的な作図)">
                <p><InlineMath math="\pi \approx 355/113" /> のような有理数で近似すれば、<InlineMath math="\sqrt{355/113}" /> は作図できる。不可能なのは、誤差のない作図である。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>半径 <InlineMath math="1" /> の円と、面積が等しい1辺 <InlineMath math="\sqrt{\pi}" /> の正方形。この正方形は定木とコンパスでは作図できない。</>}>
                <Fig41614 />
            </Figure>

            <p className="leading-relaxed">幾何の作図の問題が、数の代数的な性質の問題に翻訳され、解析的な定理で解決されました。このコースで見てきた代数と解析の結びつきを象徴する結果です。</p>

            <ContentBox type="remark" title="未解決の問題">
                <p><InlineMath math="e + \pi" /> や <InlineMath math="e \pi" /> がそれぞれ無理数かどうかは、今も分かっていません。ただし、少なくとも一方が超越数であることは分かります。両方が代数的なら、<InlineMath math="e" /> と <InlineMath math="\pi" /> は代数的数を係数とする2次方程式の根になり、代数的数になってしまうからです。シャヌエルの予想は、これらの未解決の問題の多くを含んでいます。</p>
            </ContentBox>

            <p className="leading-relaxed">角の3等分や立方体の倍積が不可能であることは、拡大の次数を調べるだけで示せました。円積問題はそれらと違い、代数的な次数の議論では届かず、解析的な超越性の証明が必要でした。3つの作図問題は、同じ形の問いでありながら、難しさの種類が異なっていたのです。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>相異なる代数的数の指数は、代数的数の係数で一次独立である（Theorem 7.4-1）。</li>
                    <li><InlineMath math="\pi" /> は超越数である。</li>
                    <li>よって、円と同じ面積の正方形は作図できない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
