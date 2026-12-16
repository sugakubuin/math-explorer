import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function SolvableGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.3 では、自明でない正規部分群をもたない単純群を調べました。本節では反対に、アーベル群を積み重ねて作られる群、すなわち可解群を定義します。その道具が交換子と交換子群で、交換子群は群が可換からどれだけ離れているかを測る正規部分群です。可解群はガロア理論を通じて、方程式が累乗根で解けるかどうかという古典的な問題と結びついています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交換子と交換子群</h2>

            <p>
                <InlineMath math="ab = ba" /> は <InlineMath math="aba^{-1}b^{-1} = e" /> と書き直せます。左辺は二つの元がどれだけ可換でないかを測る量と考えられます。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (交換子と交換子群)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b" /> について</p>
                <BlockMath math="[a, b] = aba^{-1}b^{-1}" />
                <p className="mt-2">を <InlineMath math="a" /> と <InlineMath math="b" /> の<b>交換子（commutator）</b>という。交換子全体で生成される部分群</p>
                <BlockMath math="[G, G] = \langle [a, b] \mid a, b \in G \rangle" />
                <p className="mt-2">を <InlineMath math="G" /> の<b>交換子群（commutator subgroup）</b>または<b>導来部分群（derived subgroup）</b>といい、<InlineMath math="D(G)" />、<InlineMath math="G'" /> とも書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (交換子の計算)">
                <p>(1) <InlineMath math="[a, b] = e" /> は <InlineMath math="ab = ba" /> と同値である。とくに <InlineMath math="G" /> がアーベル群なら、すべての交換子が <InlineMath math="e" /> なので <InlineMath math="[G, G] = \{e\}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S_3" /> で <InlineMath math="[(1\,2), (1\,3)]" /> を計算する。互換は自分自身が逆元なので、Example 1.2-8 (2) と Example 1.3-3 を使って</p>
                <BlockMath math="\begin{aligned} [(1\,2), (1\,3)] &= (1\,2)(1\,3)(1\,2)(1\,3) \\ &= \bigl((1\,2)(1\,3)\bigr)^2 = (1\,3\,2)^2 \\ &= (1\,2\,3) \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                交換子群には、二つの基本的な性質があります。一つ目は、つねに正規部分群であることです。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (交換子群の正規性)">
                <p>任意の群 <InlineMath math="G" /> について <InlineMath math="[G, G] \trianglelefteq G" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g, a, b \in G" /> について、<InlineMath math="(gag^{-1})^{-1} = ga^{-1}g^{-1}" /> などを使うと</p>
                <BlockMath math="\begin{aligned} g[a, b]g^{-1} &= (gag^{-1})(gbg^{-1}) \\ &\qquad \cdot (ga^{-1}g^{-1})(gb^{-1}g^{-1}) \\ &= [gag^{-1}, gbg^{-1}] \end{aligned}" />
                <p className="mt-2">である。よって交換子全体の集合 <InlineMath math="C" /> は共役で閉じている。Proposition 4.3-1 の証明と同じ議論により、共役で閉じた集合が生成する部分群は正規部分群なので、<InlineMath math="[G, G] = \langle C \rangle \trianglelefteq G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二つ目は、商群が可換になる条件を交換子群が完全に支配していることです。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (アーベル商群と交換子群)">
                <p><InlineMath math="N \trianglelefteq G" /> とする。<InlineMath math="G/N" /> がアーベル群であるための必要十分条件は、<InlineMath math="[G, G] \subset N" /> であることである。とくに <InlineMath math="G/[G, G]" /> はアーベル群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a, b \in G" /> について、Corollary 3.1-1 より</p>
                <BlockMath math="\begin{aligned} (aN)(bN) = (bN)(aN) &\iff abN = baN \\ &\iff (ba)^{-1}ab = a^{-1}b^{-1}ab \in N \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="a^{-1}b^{-1}ab = [a^{-1}, b^{-1}]" /> であり、<InlineMath math="a, b" /> が <InlineMath math="G" /> 全体を動くと <InlineMath math="a^{-1}, b^{-1}" /> も <InlineMath math="G" /> 全体を動く。よって <InlineMath math="G/N" /> がアーベル群であることは、すべての交換子が <InlineMath math="N" /> に属することと同値である。<InlineMath math="N" /> は部分群なので、これは <InlineMath math="[G, G] \subset N" /> と同値である（Definition 2.4-1 の最小性）。最後の主張は、Proposition 4.4-1 より <InlineMath math="N = [G, G]" /> にこの結果を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二つの命題を組み合わせると、<InlineMath math="S_3" /> の交換子群が決定できます。
            </p>

            <ContentBox type="example" title={<span>Example 4.4-2 (<InlineMath math="S_3" /> の交換子群)</span>}>
                <p><InlineMath math="N = \langle (1\,2\,3) \rangle" /> とする。<InlineMath math="S_3/N" /> は位数 <InlineMath math="2" /> の群なので、Corollary 3.3-1 よりアーベル群であり、Proposition 4.4-2 より <InlineMath math="[S_3, S_3] \subset N" /> である。一方 Example 4.4-1 (2) より <InlineMath math="(1\,2\,3) \in [S_3, S_3]" /> なので <InlineMath math="N \subset [S_3, S_3]" /> である。よって</p>
                <BlockMath math="[S_3, S_3] = \langle (1\,2\,3) \rangle" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可解群の定義と例</h2>

            <p>
                交換子群をとる操作をくり返すと、部分群の減少列が得られます。この列がいつか単位元に到達する群を考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.4-2 (導来列と可解群)">
                <p>群 <InlineMath math="G" /> について、部分群の列</p>
                <BlockMath math="G^{(0)} = G, \qquad G^{(k+1)} = [G^{(k)}, G^{(k)}] \quad (k \geq 0)" />
                <p className="mt-2">を <InlineMath math="G" /> の<b>導来列（derived series）</b>という。ある <InlineMath math="k" /> で <InlineMath math="G^{(k)} = \{e\}" /> となるとき、<InlineMath math="G" /> を<b>可解群（solvable group）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (可解群の例)">
                <p>(1) アーベル群 <InlineMath math="G" /> は <InlineMath math="G^{(1)} = [G, G] = \{e\}" /> なので可解群である。</p>
                <p className="mt-2">(2) <InlineMath math="S_3" /> は可解群である。Example 4.4-2 より <InlineMath math="S_3^{(1)} = \langle (1\,2\,3) \rangle" /> であり、これは巡回群なのでアーベル群で、<InlineMath math="S_3^{(2)} = \{e\}" /> である。導来列は <InlineMath math="S_3 \supset \langle (1\,2\,3) \rangle \supset \{e\}" /> である。</p>

            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>可解群。<InlineMath math="S_3 \supset \langle (1\,2\,3) \rangle \supset \{e\}" /> の列で、隣り合う商がアーベル群になる。</>}>
                <Fig4_4_1 />
            </Figure>

            <p>
                導来列そのものを計算するのは大変なことが多いので、可解性を別の列で判定できると便利です。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (可解群の特徴づけ)">
                <p>群 <InlineMath math="G" /> について、次の 2 条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> は可解群である。</p>
                <p className="mt-2">(2) 部分群の列</p>
                <BlockMath math="G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}" />
                <p className="mt-2">で、各 <InlineMath math="i" /> について <InlineMath math="G_{i+1} \trianglelefteq G_i" /> かつ <InlineMath math="G_i/G_{i+1}" /> がアーベル群となるものが存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="G^{(k)} = \{e\}" /> とし、<InlineMath math="G_i = G^{(i)}" />、<InlineMath math="r = k" /> とおく。Proposition 4.4-1 を群 <InlineMath math="G^{(i)}" /> に適用すると <InlineMath math="G^{(i+1)} \trianglelefteq G^{(i)}" /> であり、Proposition 4.4-2 より <InlineMath math="G^{(i)}/G^{(i+1)}" /> はアーベル群である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="i" /> についての帰納法で <InlineMath math="G^{(i)} \subset G_i" /> を示す。<InlineMath math="i = 0" /> では等号である。<InlineMath math="G^{(i)} \subset G_i" /> とする。<InlineMath math="G_i/G_{i+1}" /> はアーベル群なので、Proposition 4.4-2 を群 <InlineMath math="G_i" /> に適用すると <InlineMath math="[G_i, G_i] \subset G_{i+1}" /> である。<InlineMath math="G^{(i)}" /> の元どうしの交換子は <InlineMath math="G_i" /> の元どうしの交換子なので、<InlineMath math="G^{(i+1)} = [G^{(i)}, G^{(i)}] \subset [G_i, G_i] \subset G_{i+1}" /> である。よって <InlineMath math="G^{(r)} \subset G_r = \{e\}" /> であり、<InlineMath math="G" /> は可解群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                行列の群で、導来列を具体的に計算してみます。
            </p>

            <ContentBox type="example" title="Example 4.4-4 (上三角行列の群の可解性)">
                <p>可逆な上三角 <InlineMath math="2 \times 2" /> 実行列の群 <InlineMath math="B" />（Example 4.1-4）と、対角成分が <InlineMath math="1" /> の上三角行列全体</p>
                <BlockMath math="U = \left\{ \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix} \,\middle|\, t \in \mathbb{R} \right\}" />
                <p className="mt-2">を考える。上三角行列の積の対角成分は対角成分どうしの積であり、<InlineMath math="X = \begin{pmatrix} a & b \\ 0 & d \end{pmatrix}" /> の逆行列の対角成分は <InlineMath math="a^{-1}, d^{-1}" /> である。よって交換子 <InlineMath math="XYX^{-1}Y^{-1}" /> の対角成分は <InlineMath math="aa'a^{-1}a'^{-1} = 1" /> と <InlineMath math="dd'd^{-1}d'^{-1} = 1" /> であり、交換子はすべて <InlineMath math="U" /> に属する。<InlineMath math="U" /> は部分群なので <InlineMath math="B^{(1)} = [B, B] \subset U" /> である。さらに</p>
                <BlockMath math="\begin{pmatrix} 1 & s \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & s + t \\ 0 & 1 \end{pmatrix}" />
                <p className="mt-2">より <InlineMath math="U" /> はアーベル群なので、<InlineMath math="B^{(1)}" /> の元どうしの交換子は <InlineMath math="I" /> であり、<InlineMath math="B^{(2)} = \{I\}" /> である。よって <InlineMath math="B" /> は可解群である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可解性の遺伝と非可解性</h2>

            <p>
                可解性は部分群に受け継がれます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-3 (可解群の部分群)">
                <p>可解群 <InlineMath math="G" /> の部分群 <InlineMath math="H" /> は可解群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で <InlineMath math="H^{(k)} \subset G^{(k)}" /> を示す。<InlineMath math="k = 0" /> では <InlineMath math="H \subset G" /> である。<InlineMath math="H^{(k)} \subset G^{(k)}" /> なら、<InlineMath math="H^{(k)}" /> の元どうしの交換子は <InlineMath math="G^{(k)}" /> の元どうしの交換子なので、<InlineMath math="H^{(k+1)} \subset G^{(k+1)}" /> である。<InlineMath math="G^{(k)} = \{e\}" /> となる <InlineMath math="k" /> について <InlineMath math="H^{(k)} = \{e\}" /> であり、<InlineMath math="H" /> は可解群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一方、単純群のうち非可換なものは、可解群からもっとも遠い群です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-4 (非可換単純群は可解でない)">
                <p>非可換な単純群は可解群ではない。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> を非可換な単純群とする。可換でない <InlineMath math="a, b" /> があるので <InlineMath math="[a, b] \neq e" /> であり、<InlineMath math="[G, G] \neq \{e\}" /> である。Proposition 4.4-1 より <InlineMath math="[G, G]" /> は正規部分群なので、単純性から <InlineMath math="[G, G] = G" /> である。すると帰納法によりすべての <InlineMath math="k" /> で <InlineMath math="G^{(k)} = G \neq \{e\}" /> となり、<InlineMath math="G" /> は可解群でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                「非可換」という仮定を外すことはできません。
            </p>

            <ContentBox type="example" title="Example 4.4-5 (仮定の必要性)">
                <p><InlineMath math="p" /> を素数とすると、<InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> は単純群である（Example 4.3-1）が、アーベル群なので可解群でもある（Example 4.4-3 (1)）。単純群が可解でないことを結論するには、非可換性が必要である。</p>

            </ContentBox>

            <p>
                §7.2 では、<InlineMath math="A_n" />（<InlineMath math="n \geq 5" />）が非可換単純群であることを示し、この二つの命題から <InlineMath math="S_n" />（<InlineMath math="n \geq 5" />）が可解でないことを導きます。この事実は、方程式論の歴史的な問題と深く結びついています。
            </p>

            <ContentBox type="remark" title="方程式論との関わり">
                <p>2 次方程式には解の公式があり、3 次・4 次方程式にも累乗根を使った解の公式があります。しかし 5 次以上の一般の方程式には、四則演算と累乗根だけで解を表す公式が存在しません。ガロアは、方程式に「ガロア群」と呼ばれる群を対応させ、方程式が累乗根で解けることとガロア群が可解群であることが同値であることを示しました。5 次の一般方程式のガロア群は <InlineMath math="S_5" /> であり、<InlineMath math="S_5" /> が可解でないことから解の公式がないことが従います。「可解群」という名前はこの歴史に由来します。詳細は体論（ガロア理論）で扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「可解群」について見てきました。最後に、要点をまとめておきます。次の第5章では「準同型写像」を学びます。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>交換子 <InlineMath math="[a, b] = aba^{-1}b^{-1}" /> で生成される交換子群 <InlineMath math="[G, G]" /> は正規部分群であり、<InlineMath math="G/N" /> がアーベル群 <InlineMath math="\Leftrightarrow" /> <InlineMath math="[G, G] \subset N" /> である。<InlineMath math="[S_3, S_3] = \langle (1\,2\,3) \rangle" /> である。</li>
                    <li>導来列 <InlineMath math="G^{(k)}" /> がいつか <InlineMath math="\{e\}" /> に到達する群を可解群という。可解群は、各段の商がアーベル群となる正規列をもつ群として特徴づけられる。</li>
                    <li>アーベル群、<InlineMath math="S_3" />、上三角行列の群は可解群である。可解群の部分群は可解群であり、非可換単純群は可解群でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
