import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SolvableGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章の目標は、「5 次以上の方程式には、係数の四則演算と冪根だけで書ける解の公式が存在しない」ことを、ガロア理論で証明することです。鍵となるのは、方程式が冪根で解けることが、ガロア群が「可解群」であることと同値になるというガロアの定理です。この節では、2-8 群論I と 3-8 群論II で学んだ可解群の性質を整理し、5 次以上の対称群が可解でないことを、交換子の計算による短い議論で示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可解群の定義と基本性質</h2>

            <p className="leading-relaxed">
                可解群は、アーベル群を積み重ねて作られる群です。本章では、正規列による次の定義を使います。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (可解群)">
                <p>群 <InlineMath math="G" /> の部分群の列</p>
                <BlockMath math="G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}" />
                <p>で、各 <InlineMath math="i" /> について <InlineMath math="G_{i+1} \trianglelefteq G_i" /> かつ <InlineMath math="G_i/G_{i+1}" /> がアーベル群であるものが存在するとき、<InlineMath math="G" /> を<b>可解群（solvable group）</b>といい、このような列を<b>可解列</b>という。導来列 <InlineMath math="G^{(k)}" /> がいずれ <InlineMath math="\{e\}" /> になるという定義と同値である（2-8 群論I Theorem 4.4-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (可解群の例)">
                <p>(1) アーベル群 <InlineMath math="G" /> は、<InlineMath math="G \supset \{e\}" /> が可解列なので可解である。</p>
                <p className="mt-2">(2) <InlineMath math="S_3 \supset A_3 \supset \{e\}" /> は、<InlineMath math="S_3/A_3 \cong \mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="A_3 \cong \mathbb{Z}/3\mathbb{Z}" /> なので可解列であり、<InlineMath math="S_3" /> は可解である。</p>
                <p className="mt-2">(3) <InlineMath math="V_4 = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}" /> とすると、</p>
                <BlockMath math="S_4 \supset A_4 \supset V_4 \supset \{e\}" />
                <p>の各段は正規部分群で、商は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/3\mathbb{Z}" />、<InlineMath math="V_4" />（アーベル群）なので、<InlineMath math="S_4" /> は可解である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガロア理論との関係で必要になる可解群の性質をまとめます。いずれも群論で証明済みのものです。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (可解群の閉性)">
                <p>(1) 可解群の部分群と商群は可解である。</p>
                <p className="mt-2">(2) <InlineMath math="N \trianglelefteq G" /> で、<InlineMath math="N" /> と <InlineMath math="G/N" /> がともに可解なら、<InlineMath math="G" /> は可解である。</p>
                <p className="mt-2">(3) 有限可解群は、各因子 <InlineMath math="G_i/G_{i+1}" /> が素数位数の巡回群である可解列をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) は 3-8 群論II Theorem 6.3-2（可解群と拡大）による。部分群については 2-8 群論I Proposition 4.4-3 による。</p>
                <p className="mt-2">(3) 有限群は組成列（各因子が単純群である正規列）をもつ（3-8 群論II Theorem 6.1-1）。<InlineMath math="G" /> が可解なら、組成因子はすべて素数位数の巡回群である（3-8 群論II Theorem 6.3-1）。よって組成列が求める可解列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="x^5 - 2" /> のガロア群として後で現れる、位数 20 の群の可解列を求めます。
            </p>

            <ContentBox type="example" title="Example 7.1-2 (位数 20 のアフィン群)">
                <p><InlineMath math="G = \{x \mapsto ax + b \mid a \in \mathbb{F}_5^\times, b \in \mathbb{F}_5\}" /> を写像の合成による群とする（位数 20）。<InlineMath math="(x \mapsto ax + b) \mapsto a" /> は全射準同型 <InlineMath math="G \to \mathbb{F}_5^\times" /> で、核は平行移動の群 <InlineMath math="N = \{x \mapsto x + b\} \cong \mathbb{Z}/5\mathbb{Z}" /> である。<InlineMath math="\mathbb{F}_5^\times = \{\pm 1, \pm 2\}" /> の部分群 <InlineMath math="\{\pm 1\}" /> の逆像を <InlineMath math="M = \{x \mapsto \pm x + b\}" /> とすると、</p>
                <BlockMath math="G \supset M \supset N \supset \{\mathrm{id}\}" />
                <p>は可解列で、因子は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> である（<InlineMath math="G/N \cong \mathbb{F}_5^\times \cong \mathbb{Z}/4\mathbb{Z}" /> はアーベル群なので <InlineMath math="M \trianglelefteq G" />）。これは Proposition 7.1-1 (3) の列の例である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">5 次以上の対称群は可解でない</h2>

            <p className="leading-relaxed">
                <InlineMath math="n \geq 5" /> の <InlineMath math="S_n" /> が可解でないことは、2-8 群論I で <InlineMath math="A_n" /> の単純性から導きました。ここでは、交換子の計算だけを使う別証明を紹介します。アーベル群による商では、交換子 <InlineMath math="aba^{-1}b^{-1}" /> は単位元に移ることに注意します。
            </p>

            <ContentBox type="lemma" title="Lemma 7.1-1 (3-巡回置換と交換子)">
                <p><InlineMath math="n \geq 5" /> とし、<InlineMath math="H" /> を <InlineMath math="S_n" /> の部分群で、すべての 3-巡回置換を含むものとする。<InlineMath math="N \trianglelefteq H" /> で <InlineMath math="H/N" /> がアーベル群なら、<InlineMath math="N" /> もすべての 3-巡回置換を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3-巡回置換 <InlineMath math="(i\,j\,k)" /> をとる。<InlineMath math="n \geq 5" /> なので、<InlineMath math="i, j, k" /> と異なる 2 文字 <InlineMath math="l, m" /> がとれる。<InlineMath math="\sigma = (i\,j\,l)" />、<InlineMath math="\tau = (i\,k\,m)" /> とすると、置換の積を右から合成して計算すると</p>
                <BlockMath math="(i\,j\,k) = \sigma\tau\sigma^{-1}\tau^{-1}" />
                <p>である（各文字の行き先を追えば確かめられる。Example 7.1-3 を参照）。<InlineMath math="\sigma, \tau \in H" /> であり、<InlineMath math="H/N" /> はアーベル群なので</p>
                <BlockMath math="\sigma\tau\sigma^{-1}\tau^{-1}N = (\sigma N)(\tau N)(\sigma N)^{-1}(\tau N)^{-1} = N" />
                <p>となり、<InlineMath math="(i\,j\,k) \in N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の等式を、具体的な文字で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (交換子の検算)">
                <p><InlineMath math="i, j, k, l, m = 1, 2, 3, 4, 5" /> とし、<InlineMath math="\sigma = (1\,2\,4)" />、<InlineMath math="\tau = (1\,3\,5)" /> とする。<InlineMath math="\sigma^{-1} = (1\,4\,2)" />、<InlineMath math="\tau^{-1} = (1\,5\,3)" /> を右から順に施すと、</p>
                <BlockMath math="\begin{aligned} 1 &\to 5 \to 5 \to 1 \to 2, \\ 2 &\to 2 \to 1 \to 3 \to 3, \\ 3 &\to 1 \to 4 \to 4 \to 1 \end{aligned}" />
                <p>であり、<InlineMath math="4 \to 4 \to 2 \to 2 \to 4" />、<InlineMath math="5 \to 3 \to 3 \to 5 \to 5" /> である。よって <InlineMath math="\sigma\tau\sigma^{-1}\tau^{-1} = (1\,2\,3)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                補題を可解列に沿って繰り返し適用すると、矛盾が導かれます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 7.1-1 (<InlineMath math="S_n" /> の非可解性)</span>}>
                <p><InlineMath math="n \geq 5" /> なら、対称群 <InlineMath math="S_n" /> と交代群 <InlineMath math="A_n" /> は可解でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = S_n" /> または <InlineMath math="A_n" /> とし、可解列 <InlineMath math="G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}" /> があると仮定する。3-巡回置換は偶置換なので、<InlineMath math="G_0" /> はすべての 3-巡回置換を含む。<InlineMath math="G_i" /> がすべての 3-巡回置換を含むなら、<InlineMath math="G_{i+1} \trianglelefteq G_i" /> で <InlineMath math="G_i/G_{i+1}" /> はアーベル群なので、Lemma 7.1-1 より <InlineMath math="G_{i+1}" /> もすべての 3-巡回置換を含む。帰納的に <InlineMath math="G_r = \{e\}" /> が 3-巡回置換を含むことになり、矛盾する。別証明は 2-8 群論I Corollary 7.2-1 にある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この議論が <InlineMath math="n = 4" /> で使えない理由を確認しておきます。
            </p>

            <ContentBox type="example" title={<span>Example 7.1-4 (<InlineMath math="S_4" /> では議論が使えない)</span>}>
                <p>Lemma 7.1-1 の証明には、<InlineMath math="i, j, k" /> のほかに 2 文字 <InlineMath math="l, m" /> が必要で、合わせて 5 文字を使う。<InlineMath math="S_4" /> ではこれがとれず、実際 Example 7.1-1 (3) の可解列 <InlineMath math="S_4 \supset A_4 \supset V_4 \supset \{e\}" /> では、<InlineMath math="V_4" /> は 3-巡回置換を含まない。<InlineMath math="A_4/V_4 \cong \mathbb{Z}/3\mathbb{Z}" /> がアーベル群になるのは、4 文字の 3-巡回置換の交換子がすべて <InlineMath math="V_4" /> に入るからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                「可解」という名前について述べておきます。
            </p>

            <ContentBox type="remark" title="可解という名前の由来">
                <p>群論の用語「可解（solvable）」は、方程式が冪根で解ける（solvable by radicals）ことに由来します。§7.3 で示すように、両者はガロア群を通じてちょうど対応します。可解群は有限群の中でも重要なクラスで、奇数位数の有限群はすべて可解であるというファイト＝トンプソンの定理（1963 年）は、有限単純群の分類への出発点となりました。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>商がアーベル群である正規列（可解列）をもつ群を可解群という。<InlineMath math="S_3" />、<InlineMath math="S_4" />、アーベル群は可解である。</li>
                    <li>可解群の部分群・商群は可解で、<InlineMath math="N" /> と <InlineMath math="G/N" /> が可解なら <InlineMath math="G" /> も可解である。有限可解群は因子が素数位数の巡回群である可解列をもつ。</li>
                    <li><InlineMath math="n \geq 5" /> では、3-巡回置換が交換子として書けることから、<InlineMath math="S_n" /> と <InlineMath math="A_n" /> は可解でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
