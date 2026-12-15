import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421n } from '../figures/Figures';

export default function SecondIncompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第一不完全性定理の前半「無矛盾ならゲーデル文は証明できない」は、証明の番号を扱う有限的な議論でした。この議論を理論の内側で実行できるなら、理論は「私が無矛盾ならゲーデル文は正しい」を証明することになります。そのとき、無矛盾性自体が証明できてはならないのです。</p>

            <p className="leading-relaxed">この節では、内側で実行するために必要な3つの条件を整理し、それぞれがなぜ成り立つかを述べます。以下、<InlineMath math="T" /> は PA を含む再帰的に公理化された理論とします。内側の議論には帰納法が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可導性条件</h2>

            <p className="leading-relaxed">証明可能性述語を、記号 <InlineMath math="\Box" /> で表します。</p>

            <ContentBox type="definition" title="Definition 3.6-1 (証明可能性と無矛盾性の文)">
                <p>文 <InlineMath math="\sigma" /> に対し、<InlineMath math="\Box \sigma = \mathrm{Pr}_T(\ulcorner \sigma \urcorner)" /> と書く。<InlineMath math="\bot" /> を <InlineMath math="0 = S0" /> とし、次の文を <InlineMath math="T" /> の<b>無矛盾性を表す文</b>という。</p>
                <BlockMath math="\mathrm{Con}(T) = \neg \Box \bot" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (無矛盾性の文の形)">
                <p><InlineMath math="\mathrm{Con}(T)" /> は <InlineMath math="\forall p \, \neg \pi(p, \ulcorner \bot \urcorner)" /> と同値な <InlineMath math="\Pi_1" /> 文である。「どの数も <InlineMath math="0 = S0" /> の証明の番号でない」と述べている。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの条件のうち1つ目は、前節までの表現だけから従います。残りの2つが、PA の中で構文の議論を行う部分です。</p>

            <ContentBox type="proposition" title="Proposition 3.6-1 (可導性条件)">
                <p>任意の文 <InlineMath math="\sigma, \tau" /> について次が成り立つ。</p>
                <p className="mt-2">(D1) <InlineMath math="T \vdash \sigma" /> ならば <InlineMath math="T \vdash \Box \sigma" /></p>
                <p className="mt-2">(D2) <InlineMath math="T \vdash \Box (\sigma \to \tau) \to (\Box \sigma \to \Box \tau)" /></p>
                <p className="mt-2">(D3) <InlineMath math="T \vdash \Box \sigma \to \Box \Box \sigma" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(D1) は、証明の番号 <InlineMath math="p_0" /> について <InlineMath math="\mathrm{Prf}_T(p_0, \# \sigma)" /> が真であり、<InlineMath math="\Sigma_1" /> 完全性により <InlineMath math="\mathrm{Q}" /> で証明できることによる。</p>
                <p className="mt-2">(D2) には、2つの証明を連結して最後に結論を付け加える原始再帰関数を使う。PA の中で、原始再帰関数の定義式が全域で一意であること、得られた列が証明の条件をみたすことを、列の長さに関する帰納法で証明する。</p>
                <p className="mt-2">(D3) は、より一般の形式化された <InlineMath math="\Sigma_1" /> 完全性、すなわち「任意の <InlineMath math="\Sigma_1" /> 文 <InlineMath math="\eta" /> について <InlineMath math="T \vdash \eta \to \Box \eta" />」から従う。<InlineMath math="\Box \sigma" /> は <InlineMath math="\Sigma_1" /> 文だからである。この形式化では、前々節の <InlineMath math="\Sigma_1" /> 完全性の証明を、式の構造に沿った帰納法として PA の中で実行する。自由変数をもつ式には、各数 <InlineMath math="x" /> の数項を代入する原始再帰関数を使う。</p>
                <p className="mt-2">(D2) と (D3) の形式化は長い構文の計算になるので、ここでは要点にとどめる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">形式化された完全性の考え方を、足し算の原子式で確かめます。</p>

            <ContentBox type="example" title="Example 3.6-2 (シグマ1完全性の形式化)">
                <p>原子式 <InlineMath math="x + y = z" /> の場合、「<InlineMath math="x + y = z" /> ならば、<InlineMath math="\overline{x} + \overline{y} = \overline{z}" /> の証明がある」を PA の中で <InlineMath math="y" /> の帰納法で示す。<InlineMath math="y" /> が1増えるごとに、証明に公理 (A4) の適用を1段付け足せばよい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二不完全性定理とその周辺</h2>

            <p className="leading-relaxed">条件がそろえば、定理は短い式変形です。第二不完全性定理の証明は、数理論理学の基礎で与えた形（3-15 数理論理学I の Theorem 6.4-2）のとおりです。ここでは、無矛盾性の文がゲーデル文と同じ内容であることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 3.6-2 (ゲーデル文と無矛盾性)">
                <p><InlineMath math="G" /> を <InlineMath math="T" /> のゲーデル文とすると、次が成り立つ。</p>
                <BlockMath math="T \vdash G \leftrightarrow \mathrm{Con}(T)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T \vdash \bot \to G" /> だから、(D1) と (D2) により <InlineMath math="T \vdash \Box \bot \to \Box G" /> である。<InlineMath math="G" /> と <InlineMath math="\neg \Box G" /> の同値性から、<InlineMath math="T \vdash G \to \neg \Box \bot" />、すなわち <InlineMath math="T \vdash G \to \mathrm{Con}(T)" /> を得る。</p>
                <p className="mt-2">逆に、<InlineMath math="T \vdash G \to (\Box G \to \bot)" /> だから、(D1) と (D2) により <InlineMath math="T \vdash \Box G \to \Box (\Box G \to \bot)" /> となる。(D2) と (D3) を使うと <InlineMath math="T \vdash \Box G \to \Box \bot" /> である。対偶と <InlineMath math="G" /> の定義から <InlineMath math="T \vdash \mathrm{Con}(T) \to G" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">無矛盾性の述語の書き方で結果が変わることを、次の例で見ます。</p>

            <ContentBox type="example" title="Example 3.6-3 (第二不完全性定理の帰結)">
                <p><InlineMath math="T" /> が無矛盾なら <InlineMath math="T \vdash G" /> でないので、同値性により <InlineMath math="T \vdash \mathrm{Con}(T)" /> でもない。これが第二不完全性定理である。また、<InlineMath math="\mathrm{Con}(T)" /> は <InlineMath math="\mathbb{N}" /> で真な <InlineMath math="\Pi_1" /> 文で、<InlineMath math="T" /> では証明できない。</p>
            </ContentBox>

            <p className="leading-relaxed">ゲーデル文は人工的に見えますが、同値なものは理論の無矛盾性という、数学的に意味のある主張です。</p>

            <Figure label="Figure 3.6-1" caption={<>第二不完全性定理の流れ。内側の証明と外側の第一不完全性定理を組み合わせる</>}>
                <Fig421n />
            </Figure>

            <p className="leading-relaxed">可導性条件は、証明可能性述語の書き方に依存します。表現するだけでは足りないことに注意が必要です。</p>

            <ContentBox type="definition" title="Definition 3.6-2 (ロッサーの述語)">
                <p><InlineMath math="\rho(q, y)" /> を「<InlineMath math="q" /> は番号 <InlineMath math="y" /> の文の否定の証明の番号」を表現する式とする。次の述語を<b>ロッサー型の証明可能性述語</b>という。</p>
                <BlockMath math="\exists p \, [\, \pi(p, y) \land \forall q \leq p \, \neg \rho(q, y) \,]" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-4 (ロッサー型の無矛盾性)">
                <p><InlineMath math="T" /> が無矛盾なら、この述語も <InlineMath math="T" /> の証明可能性を正しく表す。ところが、<InlineMath math="\neg \bot" /> の証明は短いので、<InlineMath math="T" /> はこの述語による <InlineMath math="\bot" /> の「証明可能性」の否定を証明できる。第二不完全性定理が破れるのではなく、この述語が可導性条件のすべてを満たすことはないのである。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の主張が何に依存するかを、もう一度確認しておきます。</p>

            <ContentBox type="remark" title="無矛盾性の意味">
                <p>「無矛盾性は自分の中で証明できない」と言うには、無矛盾性の文が、証明の構造を正しく反映した述語で書かれていなければなりません。可導性条件は、その「正しい反映」を公理的に述べたものです。条件を満たす限り、述語の具体的な書き方によらず定理は成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">条件と同値性の形で、第二不完全性定理を整理しました。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可導性条件 (D1) から (D3) は、証明の構成と <InlineMath math="\Sigma_1" /> 完全性を理論の中で実行して得られる。</li>
                    <li><InlineMath math="T \vdash G \leftrightarrow \mathrm{Con}(T)" /> であり、第二不完全性定理が従う。</li>
                    <li>証明可能性述語の取り方を誤ると、定理の結論は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
