import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421r } from '../figures/Figures';

export default function LowenheimSkolem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">コンパクト性定理と完全性定理から、可算な理論には可算なモデルがあり、無限モデルをもつ理論はいくらでも大きいモデルをもちました。これはレーベンハイム＝スコーレムの定理の理論版です。ここでは、与えられた構造の中や上に、求める大きさの構造を作るという、より精密な形を示します。</p>

            <p className="leading-relaxed">得られる構造は、元の構造と一階の性質がまったく同じです。そのため、大きさは一階の言語では指定できない情報だと分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">下方定理と上方定理</h2>

            <p className="leading-relaxed">下向きの定理は、必要な証人だけを集めて閉じる、という単純な考え方で作れます。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (スコーレム閉包)">
                <p><InlineMath math="\mathcal{N}" /> を <InlineMath math="\mathcal{L}" /> 構造とする。各論理式 <InlineMath math="\varphi(x, \bar{y})" /> と <InlineMath math="\bar{a}" /> に対し、<InlineMath math="\mathcal{N} \models \exists x \, \varphi(x, \bar{a})" /> ならば証人を1つ選ぶ写像 <InlineMath math="f_\varphi" /> を固定する。<InlineMath math="A \subseteq N" /> に対し、すべての <InlineMath math="f_\varphi" /> と関数記号で閉じた最小の部分集合を <InlineMath math="A" /> の<b>スコーレム閉包</b>（Skolem hull）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (閉包の大きさ)">
                <p><InlineMath math="A" /> が可算で <InlineMath math="\mathcal{L}" /> が可算なら、式と引数の組は可算個なので、閉包は可算回の追加で得られる可算集合になる。実数体の中で有理数の全体から出発すると、代数的な実数をすべて含む可算な部分体になる。</p>
            </ContentBox>

            <p className="leading-relaxed">閉包ができれば、判定法により初等部分構造が得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (下方レーベンハイム＝スコーレムの定理)">
                <p><InlineMath math="\mathcal{N}" /> を無限構造とし、<InlineMath math="A \subseteq N" /> とする。<InlineMath math="|A| + |\mathcal{L}| + \aleph_0 \leq \kappa \leq |N|" /> となる任意の基数 <InlineMath math="\kappa" /> に対し、<InlineMath math="A \subseteq M" />、<InlineMath math="|M| = \kappa" /> をみたす <InlineMath math="\mathcal{M} \preceq \mathcal{N}" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> に元を足して <InlineMath math="|A| = \kappa" /> としてよい。<InlineMath math="M" /> を <InlineMath math="A" /> のスコーレム閉包とする。閉包は <InlineMath math="\omega" /> 回の追加で得られ、各段の大きさは <InlineMath math="\kappa" /> 以下なので <InlineMath math="|M| = \kappa" /> である。<InlineMath math="M" /> は関数記号で閉じるので部分構造になる。<InlineMath math="\bar{a} \in M^n" /> で <InlineMath math="\mathcal{N} \models \exists x \, \varphi(x, \bar{a})" /> なら、<InlineMath math="f_\varphi(\bar{a}) \in M" /> が証人である。タルスキ＝ヴォートの判定法により <InlineMath math="\mathcal{M} \preceq \mathcal{N}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を実数体に使うと、次のような体が現れます。</p>

            <ContentBox type="example" title="Example 4.3-2 (可算な実閉体)">
                <p>順序体の言語で <InlineMath math="\mathbb{R}" /> に定理を適用すると、可算な順序体で <InlineMath math="\mathbb{R}" /> と同じ一階の性質をもつものが得られる。このような体は実数全体ではないので、完備ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">上向きの定理は、図式とコンパクト性から出ます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (上方レーベンハイム＝スコーレムの定理)">
                <p><InlineMath math="\mathcal{M}" /> を無限構造とする。<InlineMath math="\kappa \geq |M| + |\mathcal{L}|" /> となる任意の基数 <InlineMath math="\kappa" /> に対し、<InlineMath math="|N| = \kappa" /> をみたす初等拡大 <InlineMath math="\mathcal{N} \succeq \mathcal{M}" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>図式 <InlineMath math="\mathrm{Th}(\mathcal{M}, M)" /> に、新しい定数 <InlineMath math="d_i" />（<InlineMath math="i \lt \kappa" />）と、<InlineMath math="i \neq j" /> の文 <InlineMath math="d_i \neq d_j" /> を加える。有限部分は、<InlineMath math="\mathcal{M}" /> が無限なので <InlineMath math="\mathcal{M}" /> の中で満たせる。コンパクト性定理により、モデル <InlineMath math="\mathcal{N}'" /> があり、その大きさは少なくとも <InlineMath math="\kappa" /> である。これは <InlineMath math="\mathcal{M}" /> の初等拡大とみなせる。下方定理を <InlineMath math="A = M" /> と <InlineMath math="\kappa" /> 個の <InlineMath math="d_i" /> に適用して、大きさ <InlineMath math="\kappa" /> の <InlineMath math="\mathcal{N} \preceq \mathcal{N}'" /> をとる。<InlineMath math="M \subseteq N" /> と <InlineMath math="\mathcal{M} \preceq \mathcal{N}'" /> から <InlineMath math="\mathcal{M} \preceq \mathcal{N}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上向きの定理を算術に当てはめてみます。</p>

            <ContentBox type="example" title="Example 4.3-3 (非可算な自然数の模型)">
                <p><InlineMath math="(\mathbb{N}, 0, S, +, \cdot)" /> に定理を適用すると、どの無限基数 <InlineMath math="\kappa" /> に対しても、真な算術の文をすべて満たす大きさ <InlineMath math="\kappa" /> の構造がある。一階の公理では自然数の全体を特定できない。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>下方と上方の定理。下方は中に小さいモデルを、上方は外に大きいモデルを作る</>}>
                <Fig421r />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スコーレムのパラドックス</h2>

            <p className="leading-relaxed">定理を集合論に適用すると、奇妙な結論が出ます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (可算なモデル)">
                <p>集合論 ZFC が無矛盾ならば、ZFC は可算なモデルをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ZFC の言語は所属の記号1個の可算な言語である。完全性定理により、無矛盾な ZFC はモデルをもつ。可算な言語の理論は、高々可算なモデルをもつ（下方定理）。ZFC は無限公理をもつので、そのモデルは有限ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ZFC は「非可算な集合がある」ことを証明します。可算なモデルの中にも、非可算だと主張される集合があるはずです。これがパラドックスに見える点です。</p>

            <ContentBox type="example" title="Example 4.3-4 (解消の確認)">
                <p>可算なモデル <InlineMath math="\mathcal{M}" /> の中で「<InlineMath math="\mathcal{M}" /> の実数の全体は非可算」とは、<InlineMath math="\mathcal{M}" /> に属する全単射が <InlineMath math="\mathcal{M}" /> の自然数との間に存在しない、という意味である。外から見ると可算だが、その数え上げの写像は <InlineMath math="\mathcal{M}" /> の元ではない。可算かどうかは、構造の中にどんな写像があるかに依存する相対的な概念である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで見た現象は、集合論のモデルを考えるときの基本になります。</p>

            <ContentBox type="remark" title="絶対性">
                <p>「可算」のように、モデルによって意味が変わる性質と、「順序数である」のように変わらない性質があります。変わらない性質を<b>絶対的</b>といい、集合論の独立性の証明では、この区別が中心的な役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">大きさは一階の言語では制御できない、というのが共通の教訓です。</p>

            <p className="leading-relaxed">下方と上方の定理を合わせると、可算な言語の理論が無限モデルをもつとき、すべての無限基数にモデルがあります。理論のモデルの大きさは、一階の言語では指定できないのです。後の章では、大きさを固定したときにモデルが何種類あるかを調べます。</p>

            <p className="leading-relaxed">大きさを変えても理論は変わらない、という事実は繰り返し使います。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>下方定理は、指定した部分集合を含む小さな初等部分構造を、証人を集めて作る。</li>
                    <li>上方定理は、図式とコンパクト性により、任意に大きい初等拡大を作る。</li>
                    <li>スコーレムのパラドックスは、可算性がモデルの中に相対的な概念であることから解消する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
