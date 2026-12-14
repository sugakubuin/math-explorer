import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_2_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限群の既約指標の値を並べた表は、その群の表現の情報をすべて含んでいます。表を作る作業は、パズルに似ています。分かっている表現から始め、直交関係を使って残りの行を埋めていくのです。この節では、表の性質を整理し、いくつかの群で実際に表を完成させます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標表とその性質</h2>

            <ContentBox type="definition" title="Definition 2.3-1 (指標表)">
                <p><InlineMath math="G" /> の既約指標を行に、共役類を列に並べ、<InlineMath math="\chi_i(g_j)" /> を成分とする表を <InlineMath math="G" /> の<b>指標表</b>（character table）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (4次巡回群の指標表)">
                <p><InlineMath math="C_4 = \langle r \rangle" /> の元 <InlineMath math="e, r, r^2, r^3" /> を列とすると、指標表の行は</p>
                <BlockMath math="\begin{aligned} &(1, 1, 1, 1), \ (1, i, -1, -i), \\ &(1, -1, 1, -1), \ (1, -i, -1, i) \end{aligned}" />
                <p className="mt-2">の4つである。</p>
            </ContentBox>

            <p className="leading-relaxed">指標表の形と、行と列の関係は、前の節の定理から直ちに分かります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (指標表の性質)">
                <p>(1) 指標表は正方行列の形をしている。</p>
                <p className="mt-2">(2) 行は、共役類の大きさで重みを付けた内積に関して直交する。</p>
                <p className="mt-2">(3) 異なる列は直交し、各列の絶対値の2乗和は中心化群の位数である。</p>
                <p className="mt-2">(4) 第1列（単位元の列）の2乗和は <InlineMath math="|G|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は Proposition 1.5-2、(2) は Theorem 2.2-1、(3) は Theorem 2.2-3 である。(4) は (3) を <InlineMath math="g = h = e" /> に適用したものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、小さい群の表現を利用して、大きい群の表現を作る方法を用意します。正規部分群 <InlineMath math="N" /> があれば、剰余群 <InlineMath math="G/N" /> の表現は、射影との合成で <InlineMath math="G" /> の表現になります。これを持ち上げといいます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (剰余群からの持ち上げ)">
                <p><InlineMath math="N" /> を <InlineMath math="G" /> の正規部分群とする。</p>
                <p className="mt-2">(1) <InlineMath math="G/N" /> の既約表現を持ち上げたものは <InlineMath math="G" /> の既約表現であり、核が <InlineMath math="N" /> を含む <InlineMath math="G" /> の既約表現は、すべてこの形で得られる。</p>
                <p className="mt-2">(2) 1次の表現の個数は、指数 <InlineMath math="[G : [G, G]]" /> に等しい。</p>
                <p className="mt-2">(3) 表現の核は <InlineMath math="\ker \chi = \{ g \mid \chi(g) = \chi(e) \}" /> であり、正規部分群は、いくつかの既約指標の核の共通部分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 持ち上げた表現の不変部分空間は、<InlineMath math="G/N" /> の表現の不変部分空間と同じである。核が <InlineMath math="N" /> を含む表現は <InlineMath math="G/N" /> を経由する。</p>
                <p className="mt-2">(2) Proposition 1.1-1 により、1次の表現は可換群 <InlineMath math="G/[G,G]" /> の既約表現である。可換群では類がすべて1元なので、その個数は位数に等しい。</p>
                <p className="mt-2">(3) 前半は Proposition 2.1-1 (3) である。<InlineMath math="G/N" /> の正則表現は忠実だから、それを持ち上げた表現の核は <InlineMath math="N" /> である。この表現の既約成分の核の共通部分が <InlineMath math="N" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(3) は、指標表を見るだけで、その群の正規部分群がすべて分かることを意味します。群の構造に関する情報が、数の表に詰まっているのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標表の計算例</h2>

            <p className="leading-relaxed">4次対称群の指標表を作ります。共役類は、単位元、互換（6個）、2つの互換の積（3個）、3次巡回置換（8個）、4次巡回置換（6個）の5つなので、既約指標は5つです。</p>

            <ContentBox type="example" title="Example 2.3-2 (4次対称群の指標表)">
                <p>列を上の順に並べる。1次の指標は、自明指標 <InlineMath math="(1,1,1,1,1)" /> と符号指標 <InlineMath math="(1,-1,1,1,-1)" /> である。<InlineMath math="S_4" /> はクラインの四元群 <InlineMath math="V_4" /> を正規部分群にもち <InlineMath math="S_4 / V_4 \cong S_3" /> だから、<InlineMath math="\chi_W" /> の持ち上げ <InlineMath math="(2,0,2,-1,0)" /> が得られる。置換表現の指標 <InlineMath math="(4,2,0,1,0)" /> から自明指標を引くと <InlineMath math="(3,1,-1,0,-1)" /> であり、ノルムは <InlineMath math="1" /> である。これに符号を掛けた <InlineMath math="(3,-1,-1,0,1)" /> が5番目である。次数の2乗和は <InlineMath math="1+1+4+9+9 = 24" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">指標表が完成すれば、正規部分群も読み取れます。2次の指標の核は <InlineMath math="V_4" />、符号指標の核は交代群 <InlineMath math="A_4" /> です。</p>

            <ContentBox type="example" title="Example 2.3-3 (位数8の非可換群の指標表)">
                <p>二面体群 <InlineMath math="D_4" /> と四元数群 <InlineMath math="Q_8" /> は、どちらも中心が位数 <InlineMath math="2" /> で、中心による剰余群は <InlineMath math="(\mathbb{Z}/2\mathbb{Z})^2" /> である。持ち上げで 1 次の指標が4つ得られ、2乗和から残りは 2 次の指標1つである。その値は第二直交関係から定まり、単位元で <InlineMath math="2" />、中心の非自明元で <InlineMath math="-2" />、他の類で <InlineMath math="0" /> となる。2つの群の指標表は一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この例は、指標表が群を同型を除いて決定するわけではないことを示しています。一方で、可換かどうか、単純かどうか、可解かどうかといった多くの性質は、指標表から判定できます。次の節では、指標の値そのものがもつ整数論的な性質を調べます。</p>

            <ContentBox type="remark" title="指標表から読めるもの">
                <p>指標表からは、群の位数、各共役類の大きさ、すべての正規部分群とその包含関係、交換子群、中心が読み取れます。一方、元の位数は読み取れるとは限りません。四元数群には位数 <InlineMath math="4" /> の元が6個ありますが、二面体群 <InlineMath math="D_4" /> には2個しかないのに、指標表は同じです。</p>
            </ContentBox>

            <p className="leading-relaxed">指標表を作るときは、まず1次の指標を求め、次に置換表現などの作りやすい表現から既約成分を取り出し、最後に直交関係で残りを埋める、という順序が有効です。部分群の表現から作る方法は、次の章で扱います。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指標表は正方であり、行と列がそれぞれ直交する。</li>
                    <li>剰余群の指標は、<InlineMath math="G" /> の指標に持ち上げられる。</li>
                    <li>1次の指標の個数は <InlineMath math="[G : [G, G]]" /> である。</li>
                    <li>正規部分群は、指標の核の共通部分として指標表から読める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
