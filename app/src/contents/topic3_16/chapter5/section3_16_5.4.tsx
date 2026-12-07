import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FunctorsAndLimits() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関手は対象と射を運びますが、普遍性まで運ぶとは限りません。本節では、関手と極限の関係を表す言葉を定め、hom 関手が極限を保つことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">保存と反映</h2>
            <p className="leading-relaxed"><InlineMath math="F" /> を適用すると、<InlineMath math="D" /> の上の錐 <InlineMath math="\lambda" /> は <InlineMath math="FD" /> の上の錐 <InlineMath math="F\lambda" /> になります。問題は、それが極限錐になるかどうかです。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (極限の保存と反映)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> と図式 <InlineMath math="D \colon \mathcal{J} \to \mathcal{C}" /> を考える。<InlineMath math="F" /> が <InlineMath math="D" /> の極限を<b>保存する（preserve）</b>とは、<InlineMath math="D" /> の任意の極限錐 <InlineMath math="\lambda" /> に対し <InlineMath math="F\lambda" /> が <InlineMath math="FD" /> の極限錐になることをいう。<InlineMath math="F" /> が<b>反映する（reflect）</b>とは、錐 <InlineMath math="\lambda" /> に対し <InlineMath math="F\lambda" /> が極限錐ならば <InlineMath math="\lambda" /> が極限錐であることをいう。余極限についても同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (保存する例と保存しない例)">
                <p>忘却関手 <InlineMath math="U \colon \mathbf{Grp} \to \mathbf{Set}" /> は直積を保存する。直積群の台集合は、台集合の直積である。一方、余積は保存しない。<InlineMath math="\mathbb{Z}/2 \ast \mathbb{Z}/2" /> は無限群だが、台集合の非交和は4元である。</p>
            </ContentBox>
            <p className="leading-relaxed">反映は、行き先で確かめた普遍性を、もとの圏に持ち帰るための性質です。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (充満忠実関手は極限を反映する)">
                <p>充満忠実な関手は、すべての極限を反映する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda \colon \Delta_L \Rightarrow D" /> を錐とし、<InlineMath math="F\lambda" /> が極限錐であるとする。任意の錐 <InlineMath math="(N, \mu)" /> に対し、<InlineMath math="F\mu" /> は <InlineMath math="FD" /> の上の錐なので、<InlineMath math="F\lambda_j \circ v = F\mu_j" /> となる <InlineMath math="v \colon FN \to FL" /> がただ1つある。充満性により <InlineMath math="v = F u" /> と書ける。<InlineMath math="F(\lambda_j u) = F\mu_j" /> と忠実性により <InlineMath math="\lambda_j u = \mu_j" /> である。別の <InlineMath math="u'" /> も同じ条件を満たせば、<InlineMath math="F u' = v = F u" /> なので、忠実性により <InlineMath math="u' = u" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">hom 関手と極限</h2>
            <p className="leading-relaxed">どの圏でも、hom 関手は極限を保ちます。証明は、極限の定義を射の集合の言葉に読み替えるだけです。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (hom 関手は極限を保存する)">
                <p>圏 <InlineMath math="\mathcal{C}" /> の任意の対象 <InlineMath math="A" /> に対し、<InlineMath math="h^A = \mathrm{Hom}(A, -)" /> は <InlineMath math="\mathcal{C}" /> に存在するすべての小さい極限を保存する。すなわち次が成り立つ。</p>
                <BlockMath math="\mathrm{Hom}(A, \lim D) \cong \lim \mathrm{Hom}(A, D(-))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(L, \pi)" /> を <InlineMath math="D" /> の極限錐とする。Corollary 5.2-1 により、右辺の <InlineMath math="\mathbf{Set}" /> における極限は、族 <InlineMath math="(\lambda_j)" />、<InlineMath math="\lambda_j \in \mathrm{Hom}(A, D_j)" /> で <InlineMath math="D(\alpha) \lambda_j = \lambda_k" /> を満たすものの集合である。これは <InlineMath math="\mathrm{Cone}(A, D)" /> そのものである。写像 <InlineMath math="u \mapsto (\pi_j u)_j" /> は、極限の普遍性により全単射 <InlineMath math="\mathrm{Hom}(A, L) \to \mathrm{Cone}(A, D)" /> である。この写像と各成分への射影の合成は <InlineMath math="h^A(\pi_j)" /> なので、<InlineMath math="h^A \pi" /> は極限錐である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">反対圏に適用すると、反変の場合が得られます。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (反変 hom 関手と余極限)">
                <p>任意の対象 <InlineMath math="A" /> に対し、反変 hom 関手は余極限を極限に移す。</p>
                <BlockMath math="\mathrm{Hom}(\mathrm{colim}\, D, A) \cong \lim \mathrm{Hom}(D(-), A)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{C}" /> の余極限は <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> の極限であり、<InlineMath math="\mathrm{Hom}_{\mathcal{C}}(-, A) = \mathrm{Hom}_{\mathcal{C}^{\mathrm{op}}}(A, -)" /> である。Theorem 5.4-1 を <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> に適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これらの結果は、よく知られた対応をまとめて説明します。</p>

            <ContentBox type="example" title="Example 5.4-2 (直和の双対空間)">
                <p><InlineMath math="\mathbf{Vect}_k" /> で <InlineMath math="A = k" /> とし、離散な図式 <InlineMath math="(V_i)" /> に Corollary 5.4-1 を適用すると、次を得る。</p>
                <BlockMath math="\Bigl( \bigoplus_i V_i \Bigr)^{\ast} \cong \prod_i V_i^{\ast}" />
                <p>無限個の直和の双対は、直和ではなく直積になる。</p>
            </ContentBox>
            <p className="leading-relaxed">表現可能関手は hom 関手と同型なので、同じ性質をもちます。</p>

            <ContentBox type="example" title="Example 5.4-3 (忘却関手は極限を保存する)">
                <p><InlineMath math="\mathbf{Grp}" />、<InlineMath math="\mathbf{Ab}" />、<InlineMath math="\mathbf{Ring}" />、<InlineMath math="\mathbf{Top}" /> の忘却関手は表現可能なので（Example 4.1-1、<InlineMath math="\mathbf{Ab}" /> は <InlineMath math="\mathbb{Z}" />）、すべての極限を保存する。そのため、これらの圏の極限の台集合は、<InlineMath math="\mathbf{Set}" /> の極限と一致する。表現可能でない関手を見分けるには、極限を保存しないことを示せばよい。</p>
            </ContentBox>
            <p className="leading-relaxed">逆に、極限を保存しない関手の例も確認しておきます。</p>

            <ContentBox type="remark" title="保存されない構成">
                <p>Example 4.1-3 のべき集合関手は、終対象である1点集合を2点集合に送るので、極限を保存しません。このことからも、表現可能でないことがわかります。次章の随伴関手では、保存される側がはっきりと定まります。右随伴は極限を、左随伴は余極限を保存します。</p>
            </ContentBox>
            <p className="leading-relaxed">次章では、自由と忘却の関係を一般化した随伴を定義します。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関手が極限錐を極限錐に送るとき、極限を保存するという。</li>
                    <li>充満忠実な関手は極限を反映する。</li>
                    <li>hom 関手は極限を保存し、反変 hom 関手は余極限を極限に移す。</li>
                    <li>表現可能な忘却関手は、極限を保存する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
