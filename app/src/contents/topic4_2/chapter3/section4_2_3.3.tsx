import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function RiemannSphereAndCompactification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面に無限遠点を1つ加えると、コンパクトなリーマン面ができます。複素解析の初歩で現れるリーマン球面を、本節ではリーマン面の枠組みで作り直し、コンパクトな面に特有の性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平面では、遠くへ行く点列には行き先がありません。行き先となる1点を加えると面はコンパクトになり、強い定理が使えるようになります。まず、加えた点の近くの座標を定めます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン球面</h2>

            <ContentBox type="definition" title="Definition 3.3-1 (リーマン球面)">
                <p><InlineMath math="\hat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}" /> に、<InlineMath math="\mathbb{C}" /> の開集合と、コンパクト集合 <InlineMath math="K" /> の補集合 <InlineMath math="\hat{\mathbb{C}} \setminus K" /> を開集合とする位相を入れる。チャートは <InlineMath math="\varphi_0(z) = z" />（<InlineMath math="\mathbb{C}" /> 上）と</p>
                <BlockMath math="\varphi_1(z) = \frac1z, \quad \varphi_1(\infty) = 0" />
                <p>（<InlineMath math="\hat{\mathbb{C}} \setminus \{0\}" /> 上）の2つとする。これを<b>リーマン球面（Riemann sphere）</b>という。拡張複素平面、複素射影直線 <InlineMath math="\mathbb{P}^1" /> ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (座標変換と射影直線)">
                <p>重なり <InlineMath math="\mathbb{C} \setminus \{0\}" /> での座標変換は <InlineMath math="z \mapsto 1/z" /> で正則である。<InlineMath math="\mathbb{C}^2 \setminus \{0\}" /> の比 <InlineMath math="[x : y]" /> の全体と考えると、<InlineMath math="[z : 1]" /> が <InlineMath math="z" />、<InlineMath math="[1 : 0]" /> が <InlineMath math="\infty" /> に対応する。</p>
            </ContentBox>
            <p className="leading-relaxed">名前のとおり、位相的には球面です。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (球面との同相)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> はコンパクトで連結なリーマン面で、2次元球面 <InlineMath math="S^2" /> に同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>立体射影</b></p>
                <BlockMath math="\sigma(x_1, x_2, x_3) = \frac{x_1 + ix_2}{1 - x_3}" />
                <p>は、北極を除いた <InlineMath math="S^2" /> から <InlineMath math="\mathbb{C}" /> への同相写像で、逆は</p>
                <BlockMath math="z \mapsto \frac{(2\,\mathrm{Re}\,z,\ 2\,\mathrm{Im}\,z,\ |z|^2 - 1)}{|z|^2+1}" />
                <p>である。北極を <InlineMath math="\infty" /> に写すと、<InlineMath math="x \to" /> 北極のとき <InlineMath math="|\sigma(x)| \to \infty" /> なので連続な全単射になる。<InlineMath math="S^2" /> はコンパクトで <InlineMath math="\hat{\mathbb{C}}" /> はハウスドルフだから同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>立体射影（断面図）。</>}>
                <Fig3_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">コンパクトであることは、関数に対して非常に強い制限を与えます。連続関数は必ず最大値をとり、正則関数は内部で最大値をとれないからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクトリーマン面の正則関数</h2>
            <p className="leading-relaxed">コンパクトな面の上には、定数でない正則関数がありません。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (正則関数の定数性)">
                <p>コンパクトリーマン面 <InlineMath math="X" /> 上の正則関数は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f|" /> は連続なので、ある点 <InlineMath math="a" /> で最大値をとる。<InlineMath math="a" /> のチャートで表すと、最大値原理より <InlineMath math="f" /> は <InlineMath math="a" /> の近傍で定数である。Theorem 3.1-1 より <InlineMath math="X" /> 全体で定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">正則な関数だけでは豊かな理論は作れないことがわかりました。値として無限大を許すと、球面への正則写像という自然な形で極を扱えます。</p>

            <p className="leading-relaxed">そこで、極を許した関数を考えます。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (有理型関数)">
                <p>正則写像 <InlineMath math="f : X \to \hat{\mathbb{C}}" /> で、恒等的に <InlineMath math="\infty" /> でないものを <InlineMath math="X" /> 上の<b>有理型関数（meromorphic function）</b>という。<InlineMath math="f^{-1}(\infty)" /> の点を<b>極（pole）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (座標で見た極)">
                <p><InlineMath math="f(z) = (z^2+1)/z" /> は <InlineMath math="\hat{\mathbb{C}}" /> 上の有理型関数である。<InlineMath math="z = 0" /> に1位の極をもつ。<InlineMath math="\infty" /> では <InlineMath math="\zeta = 1/z" /> とおくと <InlineMath math="f = (1 + \zeta^2)/\zeta" /> なので、やはり1位の極である。</p>
            </ContentBox>
            <p className="leading-relaxed">球面の上の有理型関数は、完全に決定できます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (球面の有理型関数)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> 上の有理型関数は有理関数に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極は孤立していて <InlineMath math="\hat{\mathbb{C}}" /> はコンパクトなので有限個である。有限の極 <InlineMath math="b_j" /> における主要部を <InlineMath math="P_j" />、<InlineMath math="\infty" /> における主要部（<InlineMath math="z" /> の多項式の定数項以外）を <InlineMath math="Q" /> とする。</p>
                <BlockMath math="g = f - Q - \sum_j P_j" />
                <p>はすべての点で正則である。Theorem 3.3-1 より <InlineMath math="g" /> は定数だから、<InlineMath math="f" /> は有理関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同じ考え方で、球面の対称性がわかります。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (球面の自己同型)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> の双正則写像は、メビウス変換</p>
                <BlockMath math="z \mapsto \frac{az+b}{cz+d} \quad (ad - bc \ne 0)" />
                <p>に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>双正則写像 <InlineMath math="f" /> は Theorem 3.3-2 より有理関数で、既約表示を <InlineMath math="p/q" /> とする。<InlineMath math="f" /> は単射なので、方程式 <InlineMath math="f(z) = w" /> の解は一般の <InlineMath math="w" /> で重複を含めて1つである。したがって <InlineMath math="\max(\deg p, \deg q) = 1" /> である。逆にメビウス変換は逆変換をもち、双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">球面は、コンパクトなリーマン面のうち最も単純なものです。より複雑な例は、代数方程式から作られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">代数曲線のコンパクト化</h2>
            <p className="leading-relaxed">前節の曲線は無限遠で開いていました。点を加えて閉じることができます。</p>

            <ContentBox type="example" title="Example 3.3-3 (超楕円曲線のコンパクト化)">
                <p>相異なる <InlineMath math="a_1, \ldots, a_{2g+2}" /> に対し <InlineMath math="\displaystyle w^2 = \prod_j (z - a_j)" /> を考える。<InlineMath math="|z|" /> が大きい所で <InlineMath math="\zeta = 1/z" />、<InlineMath math="v = w\zeta^{g+1}" /> とおくと</p>
                <BlockMath math="v^2 = \prod_{j=1}^{2g+2} (1 - a_j\zeta)" />
                <p>となる。<InlineMath math="\zeta = 0" /> では <InlineMath math="v = \pm 1" /> の2点が得られ、それぞれ <InlineMath math="\zeta" /> を座標にもつ。この2点を加えるとコンパクトリーマン面になる。</p>
            </ContentBox>
            <p className="leading-relaxed">次数が奇数の場合は、無限遠に加える点は1つで、そこは分岐点になります。</p>

            <ContentBox type="example" title="Example 3.3-4 (奇数次の場合)">
                <p><InlineMath math="w^2 = z^3 - z" /> では <InlineMath math="\zeta = 1/z" />、<InlineMath math="v = w\zeta^2" /> とおくと <InlineMath math="v^2 = \zeta(1 - \zeta^2)" /> である。点 <InlineMath math="(\zeta, v) = (0,0)" /> では <InlineMath math="v" /> が座標となり、無限遠点は1つである。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="コンパクト化の利点">
                <p>コンパクトにすると、関数や微分形式の全体が有限次元の空間に収まり、数え上げができるようになります。零点と極の個数が等しいことや、第9章のリーマン＝ロッホの定理は、コンパクト性があって初めて成り立ちます。</p>
            </ContentBox>
            <p className="leading-relaxed">面がコンパクトになると、正則な関数は定数だけになり、有理型関数が主役になります。この事情は、第9章の理論の出発点です。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リーマン球面は2つのチャートをもつコンパクトリーマン面で、<InlineMath math="S^2" /> に同相である（Proposition 3.3-1）。</li>
                    <li>コンパクトリーマン面の正則関数は定数である（Theorem 3.3-1）。</li>
                    <li>球面の有理型関数は有理関数、自己同型はメビウス変換である（Theorem 3.3-2、Corollary 3.3-1）。</li>
                    <li>代数曲線は無限遠点を加えてコンパクト化できる（Example 3.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
