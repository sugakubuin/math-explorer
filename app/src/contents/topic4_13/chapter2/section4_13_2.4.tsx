import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Dimension() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">直線は 1 次元、平面は 2 次元、空間の曲面は 2 次元だ、という直観があります。しかし方程式だけが与えられた図形では、次元が何かは明らかではありません。特異点があったり、次元の違う成分が混ざったりするからです。</p>

            <p className="leading-relaxed">そこで位相を使い、既約な閉部分集合を何段まで入れ子にできるかで次元を定めます。点の中に曲線があり、曲線が曲面に含まれる、という段の数を数えるわけです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次元の定義</h2>

            <ContentBox type="definition" title="Definition 2.4-1 (次元)">
                <p>位相空間 <InlineMath math="X" /> の<b>次元</b>は、相異なる既約な閉部分集合の鎖 <InlineMath math="Z_0 \subsetneq Z_1 \subsetneq \cdots \subsetneq Z_n" /> の長さの上限である。<InlineMath math="\dim X" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (直線と平面の次元)">
                <p><InlineMath math="\mathbb{A}^1" /> の鎖は、点 <InlineMath math="\subset" /> 直線で、次元は <InlineMath math="1" /> である。<InlineMath math="\mathbb{A}^2" /> には、点 <InlineMath math="\subset" /> 直線 <InlineMath math="\subset" /> 平面の鎖がある。</p>
            </ContentBox>

            <p className="leading-relaxed">対応の定理により、既約な閉部分集合の鎖は、座標環の素イデアルの鎖に向きを逆にして対応します。したがって図形の次元は、環のクルル次元と一致します。さらに可換環論の結果から、超越次数とも一致します。</p>

            <p className="leading-relaxed">つまり次元は、独立に動かせる座標の個数と考えられます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (次元の一致)">
                <p>代数的集合 <InlineMath math="X" /> に対して <InlineMath math="\dim X = \dim k[X]" /> である。<InlineMath math="X" /> が既約なら、次が成り立つ。</p>
                <BlockMath math="\dim X = \mathrm{tr.deg}_k \, k(X)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>既約な閉部分集合の鎖は、素イデアルの逆向きの鎖に対応するので、<InlineMath math="\dim X = \dim k[X]" /> である。<InlineMath math="X" /> が既約なら、Theorem 2.1-1 により <InlineMath math="k[X]" /> は多項式環 <InlineMath math="k[y_1, \ldots, y_d]" /> 上有限である。整拡大は次元を保つので（4-12 可換環論 の Theorem 8.1-1）、<InlineMath math="\dim k[X] = d" /> である（4-12 可換環論 の Corollary 8.1-1）。<InlineMath math="k(X)" /> は <InlineMath math="k(y_1, \ldots, y_d)" /> の有限次拡大なので、超越次数も <InlineMath math="d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定義のままでは鎖をすべて調べる必要がありますが、超越次数を使えば、座標の間の代数的な関係を数えるだけで済みます。いくつかの例で計算します。</p>

            <ContentBox type="example" title="Example 2.4-2 (次元の計算)">
                <p>(1) 既約な <InlineMath math="f \neq 0" /> の超曲面 <InlineMath math="V(f) \subset \mathbb{A}^n" /> の次元は <InlineMath math="n - 1" /> である（4-11 体論II の Theorem 7.1-1）。</p>
                <p className="mt-2">(2) ねじれ 3 次曲線 <InlineMath math="\{ (t, t^2, t^3) \}" /> の座標環は <InlineMath math="k[t]" /> で、次元は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="V(x z, y z) = V(z) \cup V(x, y)" /> の次元は、成分の次元の最大値 <InlineMath math="2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">各点での次元と超曲面</h2>

            <p className="leading-relaxed">既約な代数的集合では、次元はどこでも同じです。特定の場所だけ次元が下がる、ということは起こりません。</p>

            <p className="leading-relaxed">次の定理は、どの点を端にする鎖も、最大の長さまで伸ばせることを述べます。可換環論の下降定理と、正規化定理が使われます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (次元の局所性)">
                <p><InlineMath math="X" /> を <InlineMath math="d" /> 次元の既約な代数的集合とすると、任意の点 <InlineMath math="a \in X" /> で <InlineMath math="\mathrm{ht} \, \mathfrak{m}_a = d" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = k[X]" /> は <InlineMath math="R = k[y_1, \ldots, y_d]" /> 上有限で、<InlineMath math="\mathfrak{n} = \mathfrak{m}_a \cap R" /> は <InlineMath math="R" /> の極大イデアルである。Theorem 2.1-2 により <InlineMath math="\mathfrak{n} = (y - b)" /> で、<InlineMath math="\mathrm{ht} \, \mathfrak{n} \geq d" /> である。<InlineMath math="R" /> は整閉で <InlineMath math="A" /> は整域なので、下降定理（4-12 可換環論 の Theorem 2.3-3）により、<InlineMath math="R" /> の鎖は <InlineMath math="\mathfrak{m}_a" /> の下の <InlineMath math="A" /> の鎖に持ち上がる。よって <InlineMath math="\mathrm{ht} \, \mathfrak{m}_a \geq d = \dim A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">線形代数学では、次元 <InlineMath math="n" /> の空間に 1 本の独立な 1 次方程式を課すと、次元が <InlineMath math="n - 1" /> になりました。代数幾何でも、方程式を 1 本課すと次元はちょうど <InlineMath math="1" /> 下がります。ただし、共通部分が空にならないことと、方程式が恒等的に <InlineMath math="0" /> でないことが必要です。</p>

            <p className="leading-relaxed">証明の中心は、可換環論の単項イデアル定理です。</p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (超曲面切断の次元)">
                <p><InlineMath math="X" /> を <InlineMath math="d" /> 次元の既約な代数的集合、<InlineMath math="f \in k[X]" /> を <InlineMath math="0" /> でも単元でもない元とする。<InlineMath math="V(f)" /> のすべての既約成分の次元は <InlineMath math="d - 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>成分は <InlineMath math="(f)" /> 上の極小素イデアル <InlineMath math="\mathfrak{p}" /> に対応し、<InlineMath math="\mathrm{ht} \, \mathfrak{p} = 1" /> である（4-12 可換環論 の Theorem 8.2-1）。<InlineMath math="R = k[y_1, \ldots, y_d] \subset A" /> を正規化とし、<InlineMath math="\mathfrak{q} = \mathfrak{p} \cap R" /> とする。整拡大の比較不能性と下降定理により <InlineMath math="\mathrm{ht} \, \mathfrak{q} = \mathrm{ht} \, \mathfrak{p} = 1" /> である。<InlineMath math="R" /> は一意分解整域なので <InlineMath math="\mathfrak{q} = (g)" />（<InlineMath math="g" /> は既約）で、<InlineMath math="\dim R/\mathfrak{q} = d - 1" /> である。<InlineMath math="A/\mathfrak{p}" /> は <InlineMath math="R/\mathfrak{q}" /> 上整なので、次元は <InlineMath math="d - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を繰り返すと、<InlineMath math="r" /> 本の方程式で切っても次元は高々 <InlineMath math="r" /> しか下がらないことがわかります。直観的には当たり前に見える性質が、こうして証明できます。錐と直線の例で、成分の次元を確かめます。</p>

            <ContentBox type="example" title="Example 2.4-3 (2 次の錐と直線)">
                <p><InlineMath math="X = V(x y - z^2)" /> は <InlineMath math="2" /> 次元である。<InlineMath math="f = x" /> で切ると <InlineMath math="V(x, z^2) = \{ x = z = 0 \}" /> で、直線（<InlineMath math="1" /> 次元）になる。</p>
            </ContentBox>

            <p className="leading-relaxed">次元の性質は、後の章で特異点や交点を調べるときに繰り返し使います。連立方程式の解がどれだけ自由度をもつか、という問いとの関係に触れておきます。</p>

            <ContentBox type="remark" title="次元と連立方程式">
                <p>既約な <InlineMath math="d" /> 次元の集合を <InlineMath math="r" /> 本の方程式で切ると、空でない各成分の次元は <InlineMath math="d - r" /> 以上です。これは Theorem 2.4-3 を繰り返し使うと得られます。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、零点定理によって代数と幾何の対応を完成させ、次元を定義しました。次の章では、舞台を射影空間に広げ、無限遠の点も含めて図形を調べます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>次元は既約閉部分集合の鎖の長さで、座標環のクルル次元に等しい。</li>
                    <li>既約なら、次元は関数体の超越次数である。</li>
                    <li>既約な集合では、各点での次元は全体の次元に等しい。</li>
                    <li>超曲面で切ると、各成分の次元は <InlineMath math="1" /> 下がる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
