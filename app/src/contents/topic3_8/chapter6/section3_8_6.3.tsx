import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SolvableGroupProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群論の基礎では、導来列 <InlineMath math="G^{(k+1)} = [G^{(k)}, G^{(k)}]" /> がいつか <InlineMath math="\{e\}" /> になる群を可解群と定義し（Definition 4.4-2）、可解であることが因子がアーベル群である正規列の存在と同値であることを見ました（Theorem 4.4-1）。この節では、組成因子を使って有限可解群を特徴づけ、可解性が部分群・商群・拡大で保たれることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">組成因子による特徴づけ</h2>

            <p className="leading-relaxed">
                アーベル群で単純なものは、素数位数の巡回群に限ります。実際、アーベル群の部分群はすべて正規なので、単純なアーベル群 <InlineMath math="A" /> は自明でない真部分群をもたず、単位元でない任意の元が <InlineMath math="A" /> を生成します。有限巡回群 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は <InlineMath math="n" /> の各約数の位数の部分群をもつので、<InlineMath math="n" /> は素数です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (組成因子による可解性の判定)">
                <p>有限群 <InlineMath math="G" /> が可解群であることと、<InlineMath math="G" /> の組成因子がすべて素数位数の巡回群であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> が可解なら、2-8 群論I の Theorem 4.4-1 より、因子 <InlineMath math="G_i/G_{i+1}" /> がアーベル群である正規列 <InlineMath math="G = G_0 \supset \cdots \supset G_r = \{e\}" /> がある。Proposition 6.2-1 を <InlineMath math="G_i" /> とその正規部分群 <InlineMath math="G_{i+1}" /> に <InlineMath math="i = 0, 1, \ldots" /> と繰り返し適用すると、<InlineMath math="G" /> の組成因子は、有限アーベル群 <InlineMath math="G_i/G_{i+1}" /> たちの組成因子を合わせたものである。アーベル群の商群と部分群はアーベル群なので、アーベル群の組成因子は単純なアーベル群、すなわち素数位数の巡回群である。</p>
                <p className="mt-4">逆に、組成因子がすべて素数位数の巡回群なら、組成列は因子がアーベル群である正規列なので、2-8 群論I の Theorem 4.4-1 より <InlineMath math="G" /> は可解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="S_4" /> について、導来列と組成因子の両面から確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-1 (<InlineMath math="S_4" /> の可解性)</span>}>
                <p><InlineMath math="S_4/A_4" /> はアーベル群なので <InlineMath math="[S_4, S_4] \subset A_4" /> である（2-8 群論I の Proposition 4.4-2）。交換子 <InlineMath math="[(1\,2), (2\,3)] = ((1\,2)(2\,3))^2 = (1\,2\,3)^2 = (1\,3\,2)" /> と同様の計算で 3-巡回置換はすべて交換子になり、3-巡回置換は <InlineMath math="A_4" /> を生成するので（2-8 群論I の Proposition 7.2-2）、<InlineMath math="[S_4, S_4] = A_4" /> である。同様に <InlineMath math="A_4/V" /> は位数 3 でアーベル群なので <InlineMath math="[A_4, A_4] \subset V" /> であり、<InlineMath math="[(1\,2\,3), (1\,2)(3\,4)]" /> などを計算すると型 <InlineMath math="(2, 2)" /> の置換がすべて現れるので <InlineMath math="[A_4, A_4] = V" /> である。<InlineMath math="V" /> はアーベル群なので導来列は</p>
                <BlockMath math="S_4 \supset A_4 \supset V \supset \{e\}" />
                <p>で止まり、<InlineMath math="S_4" /> は可解である。組成因子も Example 6.2-3 (1) のとおりすべて素数位数であり、Theorem 6.3-1 と一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (5 次以上の対称群)">
                <p><InlineMath math="n \geq 5" /> のとき、<InlineMath math="S_n" /> の組成因子は <InlineMath math="A_n" /> と <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> である（Example 6.2-3 (2)）。<InlineMath math="A_n" /> は位数 <InlineMath math="n!/2" /> で素数位数ではないので、Theorem 6.3-1 より <InlineMath math="S_n" /> は可解でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分群・商群・拡大に関する閉性</h2>

            <p className="leading-relaxed">
                可解群の部分群が可解であることは、2-8 群論I の Proposition 4.4-3 で示しました。商群については、導来列が全射準同型と整合することを使います。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (全射準同型と導来列)">
                <p>全射準同型 <InlineMath math="f : G \to Q" /> について、すべての <InlineMath math="k \geq 0" /> で <InlineMath math="f(G^{(k)}) = Q^{(k)}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 0" /> は全射性そのものである。<InlineMath math="f(G^{(k)}) = Q^{(k)}" /> とする。<InlineMath math="f([a, b]) = [f(a), f(b)]" /> であり、準同型による生成された部分群の像は像たちが生成する部分群なので、</p>
                <BlockMath math="\begin{aligned} f(G^{(k+1)}) &= \langle [f(a), f(b)] \mid a, b \in G^{(k)} \rangle \\ &= \langle [x, y] \mid x, y \in Q^{(k)} \rangle = Q^{(k+1)} \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これを使うと、可解性は「正規部分群と商群に分けて」判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (可解群と拡大)">
                <p>群 <InlineMath math="G" /> の正規部分群 <InlineMath math="N" /> について、<InlineMath math="G" /> が可解であることと、<InlineMath math="N" /> と <InlineMath math="G/N" /> がともに可解であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi : G \to G/N" /> を商写像とする。<InlineMath math="G^{(k)} = \{e\}" /> なら、<InlineMath math="N" /> は 2-8 群論I の Proposition 4.4-3 より可解であり、Proposition 6.3-1 より <InlineMath math="(G/N)^{(k)} = \pi(G^{(k)}) = \{e\}" /> なので <InlineMath math="G/N" /> も可解である。</p>
                <p className="mt-4">逆に <InlineMath math="(G/N)^{(k)} = \{e\}" />、<InlineMath math="N^{(l)} = \{e\}" /> とする。Proposition 6.3-1 より <InlineMath math="\pi(G^{(k)}) = \{e\}" />、すなわち <InlineMath math="G^{(k)} \subset N" /> である。部分群 <InlineMath math="A \subset B" /> なら <InlineMath math="[A, A] \subset [B, B]" /> なので、帰納的に <InlineMath math="A^{(l)} \subset B^{(l)}" /> である。よって</p>
                <BlockMath math="G^{(k+l)} = (G^{(k)})^{(l)} \subset N^{(l)} = \{e\}" />
                <p>であり、<InlineMath math="G" /> は可解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                シローの定理の応用（§3.4）と組み合わせると、多くの位数の群が可解であることがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (可解群の例)">
                <p>次の群は可解である。</p>
                <p>(1) 有限 <InlineMath math="p" />-群。</p>
                <p>(2) 素数 <InlineMath math="p, q" /> について、位数 <InlineMath math="pq" /> または <InlineMath math="p^2q" /> の群。</p>
                <p>(3) 有限個の可解群の直積。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 位数 <InlineMath math="p^k" /> についての <InlineMath math="k" /> の帰納法で示す。<InlineMath math="k = 0" /> は明らか。<InlineMath math="k \geq 1" /> なら Theorem 3.2-1 より位数 <InlineMath math="p^{k-1}" /> の正規部分群 <InlineMath math="N" /> があり、<InlineMath math="G/N" /> は位数 <InlineMath math="p" /> の巡回群で可解、<InlineMath math="N" /> は帰納法の仮定より可解である。Theorem 6.3-2 より <InlineMath math="G" /> は可解である。</p>
                <p className="mt-4">(2) <InlineMath math="p = q" /> なら (1) に含まれる。<InlineMath math="p \neq q" /> とする。位数 <InlineMath math="pq" /> の群は、Proposition 3.4-1 より素数位数の正規部分群をもち、商群も素数位数なので、Theorem 6.3-2 より可解である。位数 <InlineMath math="p^2q" /> の群は、Proposition 3.4-2 より位数 <InlineMath math="p^2" /> か <InlineMath math="q" /> の正規部分群 <InlineMath math="N" /> をもつ。<InlineMath math="N" /> と <InlineMath math="G/N" /> の位数は一方が <InlineMath math="p^2" />、他方が <InlineMath math="q" /> であり、(1) よりともに可解なので、<InlineMath math="G" /> は可解である。</p>
                <p className="mt-4">(3) 2 つの場合を示せば帰納法で従う。<InlineMath math="G \times H" /> の正規部分群 <InlineMath math="G \times \{e\} \cong G" /> による商群は <InlineMath math="H" /> と同型なので（Proposition 4.1-1 の証明）、Theorem 6.3-2 より <InlineMath math="G \times H" /> は可解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                半直積の形で与えられた群も、Theorem 6.3-2 で可解性を判定できます。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (アフィン変換群の可解性)">
                <p>アフィン変換群 <InlineMath math="\mathrm{Aff}(\mathbb{F}_p) \cong \mathbb{F}_p \rtimes \mathbb{F}_p^\times" />（Example 4.2-4）では、平行移動のなす正規部分群 <InlineMath math="\{f_{1,b}\} \cong \mathbb{F}_p" /> はアーベル群であり、商群は <InlineMath math="\mathbb{F}_p^\times" /> と同型でアーベル群である（Proposition 4.2-1 (2)）。アーベル群は可解なので、Theorem 6.3-2 より <InlineMath math="\mathrm{Aff}(\mathbb{F}_p)" /> は可解である。<InlineMath math="p = 5" /> のとき、これは位数 20 の可解な非可換群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                可解群の理論には、深い定理と重要な応用があります。
            </p>

            <ContentBox type="remark" title="ファイト＝トンプソンの定理と方程式の可解性">
                <p>ファイトとトンプソンは 1963 年に、奇数位数の有限群はすべて可解であることを、250 ページを超える論文で証明しました。したがって非可換な有限単純群の位数は偶数です。また、可解群という名前は方程式論に由来します。多項式の根が四則演算と冪根だけで表せることと、その多項式のガロア群が可解であることが同値であり、5 次の一般の方程式に解の公式がないことは、Example 6.3-2 の <InlineMath math="S_5" /> が可解でないことに対応します。これは体論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「可解群の性質」の内容を、次にまとめます。続く §6.4 では「冪零群」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限群が可解であることと、組成因子がすべて素数位数の巡回群であることは同値である。<InlineMath math="n \geq 5" /> の <InlineMath math="S_n" /> は可解でない。</li>
                    <li>全射準同型は導来列を導来列に写す。正規部分群 <InlineMath math="N" /> について、<InlineMath math="G" /> が可解であることと、<InlineMath math="N" /> と <InlineMath math="G/N" /> がともに可解であることは同値である。</li>
                    <li><InlineMath math="p" />-群、位数 <InlineMath math="pq" />、<InlineMath math="p^2q" /> の群、可解群の直積は可解である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
