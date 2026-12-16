import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function DiagonalArgument() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節では「あらゆる無限は自然数と同じサイズ（可算）ではないか」という予感を抱かせるような結果をいくつか見ました。
                しかし、ゲオルク・カントールはこの直感を打ち砕きました。
                彼は、実数の世界が自然数の世界よりも「本質的に大きい」ことを、今日<strong>対角線論法</strong>と呼ばれる驚くべき手法で証明したのです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非可算集合の定義</h2>

            <p>
                可算集合の定義を反転させることで、さらに巨大な無限の存在を認めます。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (非可算集合)">
                <p>
                    可算集合ではない集合（すなわち、有限でもなく、自然数集合との間に全単射も存在しない集合）を、<strong>非可算集合（Uncountable Set）</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (非可算集合の例と、そうでない例)">
                <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                        実数全体 <InlineMath math="\mathbb{R}" /> と開区間 <InlineMath math="(0, 1)" /> は非可算集合である。このことは、直後の Theorem 5.3-1 で証明する。
                    </li>
                    <li>
                        自然数全体の冪集合 <InlineMath math="2^{\mathbb{N}}" /> も非可算集合である。これは §5.4 のカントールの定理から従う。
                    </li>
                    <li>
                        一方、<InlineMath math="\mathbb{Z}" /> や <InlineMath math="\mathbb{Q}" /> は §5.2 で見たように可算集合なので、非可算集合ではない。無限集合であっても、非可算とは限らない。
                    </li>
                </ul>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実数の非可算性：対角線論法</h2>

            <p>
                次に示すカントールの定理は、数学における最も美しい証明の一つに数えられます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (カントールの対角線論法)">
                <p>
                    実数全体の集合 <InlineMath math="\mathbb{R}" /> は、非可算集合である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>簡単のため、開区間 <InlineMath math="I = (0, 1)" /> が可算であると仮定して矛盾を導く（背理法）。仮定より、<InlineMath math="I" /> のすべての元を並べた列 <InlineMath math="r_1, r_2, r_3, \dots" /> が存在する。これらを小数で書き並べる：</p>
                <BlockMath math="\begin{aligned} r_1 &= 0.d_{11}d_{12}d_{13}d_{14} \dots \\ r_2 &= 0.d_{21}d_{22}d_{23}d_{24} \dots \\ r_3 &= 0.d_{31}d_{32}d_{33}d_{34} \dots \\ &\vdots \end{aligned}" />
                <p className="mt-2">次の規則で新しい数 <InlineMath math="x = 0.x_1x_2x_3 \dots" /> を作る。</p>
                <BlockMath math="x_n = \begin{cases} 1 & (d_{nn} \neq 1 \text{ のとき}) \\ 2 & (d_{nn} = 1 \text{ のとき}) \end{cases}" />
                <p className="mt-2"><InlineMath math="x" /> の小数展開は <InlineMath math="1" /> と <InlineMath math="2" /> のみからなり、<InlineMath math="0" /> や <InlineMath math="9" /> が続く部分をもたないので、<InlineMath math="x" /> の小数展開はただ1通りである。第 <InlineMath math="n" /> 位の数字が <InlineMath math="r_n" /> の展開と異なるので、<InlineMath math="x \ne r_n" /> である。これは <InlineMath math="x \in (0, 1)" /> が列に現れないことを意味し、列がすべての元を並べたという仮定に矛盾する。よって <InlineMath math="(0, 1)" /> は非可算であり、<InlineMath math="\mathbb{R}" /> も非可算である（可算集合の部分集合は可算であるので、Proposition 5.2-1 (2) の対偶による）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                対角線論法で作られる数がどのようなものか、数字を並べた具体例で見てみましょう。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (対角線の数の構成)">
                <p><InlineMath math="r_1 = 0.5000\dots" />、<InlineMath math="r_2 = 0.3333\dots" />、<InlineMath math="r_3 = 0.1111\dots" /> の先頭3項を考える。対角成分は <InlineMath math="d_{11} = 5" />、<InlineMath math="d_{22} = 3" />、<InlineMath math="d_{33} = 1" /> であるから、<InlineMath math="x_1 = 1" />、<InlineMath math="x_2 = 1" />、<InlineMath math="x_3 = 2" /> となり、<InlineMath math="x = 0.112\dots" /> である。この <InlineMath math="x" /> は <InlineMath math="r_1" /> とは第1位、<InlineMath math="r_2" /> とは第2位、<InlineMath math="r_3" /> とは第3位で異なる。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>対角線論法。対角成分 <InlineMath math="5,3,1" /> からつくった <InlineMath math="x=0.112\ldots" /> は、どの <InlineMath math="r_k" /> とも小数第 <InlineMath math="k" /> 位で異なる。</>}>
                <Fig5_3_1 />
            </Figure>

            <p className="leading-relaxed">具体的な集合に、この論法を適用します。</p>

            <ContentBox type="example" title="Example 5.3-3 (無理数全体の非可算性)">
                <p><InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> は非可算である。実際、<InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> が可算ならば、</p>
                <BlockMath math="\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})" />
                <p className="mt-2">は2つの可算集合の和集合として可算になる（Proposition 5.2-2）。これは Theorem 5.3-1 に反する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角線論法の一般化</h2>

            <p>
                対角線論法は、数だけでなく「写像」や「集合」そのものに対しても応用できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (0 と 1 の無限列の非可算性)">
                <p><InlineMath math="0" /> と <InlineMath math="1" /> のみからなる無限列全体の集合 <InlineMath math="\{0, 1\}^{\mathbb{N}}" /> は非可算である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{0, 1\}^{\mathbb{N}}" /> が可算であるとして、すべての列を <InlineMath math="s_0, s_1, s_2, \dots" /> と並べる。列 <InlineMath math="t" /> を <InlineMath math="t(n) = 1 - s_n(n)" /> で定めると、<InlineMath math="t(n) \ne s_n(n)" /> であるから、すべての <InlineMath math="n" /> について <InlineMath math="t \ne s_n" /> である。これは並べたリストに <InlineMath math="t" /> が現れないことを意味し、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                0 と 1 の列でも同じ手順が働くことを、具体的な列で確認します。
            </p>

            <ContentBox type="example" title="Example 5.3-4 (列の対角線の確認)">
                <p><InlineMath math="s_0 = (0, 0, 0, \dots)" />、<InlineMath math="s_1 = (1, 1, 1, \dots)" />、<InlineMath math="s_2 = (0, 1, 0, 1, \dots)" /> の先頭3つについて、<InlineMath math="t(0) = 1 - s_0(0) = 1" />、<InlineMath math="t(1) = 1 - s_1(1) = 0" />、<InlineMath math="t(2) = 1 - s_2(2) = 1" /> である。したがって <InlineMath math="t = (1, 0, 1, \dots)" /> は、<InlineMath math="s_0" /> と第0項、<InlineMath math="s_1" /> と第1項、<InlineMath math="s_2" /> と第2項で異なる。</p>
            </ContentBox>

            <p>
                対角線論法は、数学のさまざまな場面で姿を変えて現れます。その広がりを、次の備考で見ておきましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="remark" title="無限の深淵を覗く">
                <p>
                    この証明を知った当時の数学者たちの反応は様々でした。
                    あまりの斬新さに反対する者もいましたが、ダフィット・ヒルベルトは「カントールが作ってくれたこの楽園から、我々を追い出すことは誰にもできない」と絶賛しました。
                    「無限は一つだけではない」というこの事実は、現代数学のあらゆる場所で「存在証明」を行う際の強力な武器となっています。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「カントールの対角線論法」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「カントールの定理」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>非可算集合</strong>は、自然数と全単射が作れない「可算無限より大きな」集合である。</li>
                    <li><strong>対角線論法</strong>は、いかなる網羅的なリストからも「漏れている元」を構成することで、非可算性を示す極めて強力な手法である。</li>
                    <li>実数全体の集合 <InlineMath math="\mathbb{R}" /> は非可算であり、自然数よりも「密度の高い」無限を持っている。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
