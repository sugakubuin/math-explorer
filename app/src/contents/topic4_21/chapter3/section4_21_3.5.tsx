import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421m } from '../figures/Figures';

export default function ChurchTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">命題論理では、真理値表を書けば、論理式が恒真かどうかを有限の手順で判定できました。述語論理にも同じような手順があるでしょうか。ヒルベルトはこれを「決定問題」と呼び、数理論理学の中心課題と考えました。</p>

            <p className="leading-relaxed">答えは否定的です。その証明には、有限個の公理からなる <InlineMath math="\mathrm{Q}" /> が活躍します。理論の定理を、1つの論理式の恒真性に翻訳できるからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">本質的な決定不可能性</h2>

            <p className="leading-relaxed">まず、<InlineMath math="\mathrm{Q}" /> を含む理論そのものが判定できないことを示します。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (決定可能な理論)">
                <p>理論 <InlineMath math="T" /> の定理の番号の集合が決定可能であるとき、<InlineMath math="T" /> は<b>決定可能</b>（decidable）であるという。<InlineMath math="T" /> を含む無矛盾な理論がすべて決定可能でないとき、<InlineMath math="T" /> は<b>本質的に決定不可能</b>（essentially undecidable）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (決定可能な理論)">
                <p>端点のない稠密な全順序の理論は完全で、公理が有限個なので、前節の命題により決定可能である。同じく、標数を固定した代数的閉体の理論も決定可能になる。これは第4章の量化子消去で具体的な手順が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">決定不可能性の証明では、判定器の答えの逆を述べる文を作ります。停止問題と同じ発想です。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (本質的決定不可能性)">
                <p><InlineMath math="\mathrm{Q}" /> は本質的に決定不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T \supseteq \mathrm{Q}" /> が無矛盾で決定可能とする。「<InlineMath math="n" /> は1変数論理式 <InlineMath math="\theta_n" /> の番号で、<InlineMath math="T \vdash \theta_n(\overline{n})" />」は決定可能なので、その否定 <InlineMath math="R(n)" /> も決定可能であり、ある式 <InlineMath math="\rho(x)" /> が <InlineMath math="\mathrm{Q}" /> で <InlineMath math="R" /> を表現する。<InlineMath math="k = \# \rho" /> とする。<InlineMath math="R(k)" /> が成り立つと、表現により <InlineMath math="\mathrm{Q} \vdash \rho(\overline{k})" /> だから <InlineMath math="T \vdash \rho(\overline{k})" /> となり、<InlineMath math="R(k)" /> の定義に反する。よって <InlineMath math="R(k)" /> は成り立たず、<InlineMath math="T \vdash \rho(\overline{k})" /> である。一方、表現により <InlineMath math="\mathrm{Q} \vdash \neg \rho(\overline{k})" /> だから <InlineMath math="T \vdash \neg \rho(\overline{k})" /> となり、<InlineMath math="T" /> の無矛盾性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理がどんな理論に当てはまるかを見ます。</p>

            <ContentBox type="example" title="Example 3.5-2 (ペアノ算術と集合論)">
                <p>PA は <InlineMath math="\mathrm{Q}" /> を含むので決定不可能である。どんな公理を追加しても、無矛盾である限り決定可能にはならない。集合論のように、<InlineMath math="\mathrm{Q}" /> を解釈できる理論にも同じ議論が使える。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理は、無矛盾な拡大がどれも判定できない、という強い主張です。再帰的に公理化された無矛盾な拡大が不完全であることも、ここから改めて分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">述語論理の決定問題</h2>

            <p className="leading-relaxed"><InlineMath math="\mathrm{Q}" /> の公理は有限個なので、定理かどうかは1つの式の恒真性になります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (チャーチの定理)">
                <p>言語 <InlineMath math="\mathcal{L}_{\mathrm{A}}" /> の文が恒真（すべての構造で真）であるかを判定するアルゴリズムは存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Q}" /> の7個の公理の全称閉包をすべて「かつ」で結んだ文を <InlineMath math="\alpha" /> とする。演繹定理（えんえきていり）、健全性、完全性により、任意の文 <InlineMath math="\sigma" /> について次が成り立つ。</p>
                <BlockMath math="\mathrm{Q} \vdash \sigma \iff \models \alpha \to \sigma" />
                <p className="mt-2">右辺の判定ができれば <InlineMath math="\mathrm{Q}" /> の定理が判定できるので、本質的決定不可能性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を使うと、停止問題を恒真性の問題に直接埋め込めます。</p>

            <ContentBox type="example" title="Example 3.5-3 (停止問題の帰着)">
                <p><InlineMath math="\Sigma_1" /> 式 <InlineMath math="\kappa(x)" /> が <InlineMath math="K" /> を定義するとする。<InlineMath math="\Sigma_1" /> 完全性と健全性により、<InlineMath math="n \in K" /> と <InlineMath math="\models \alpha \to \kappa(\overline{n})" /> は同値である。<InlineMath math="n \mapsto \# (\alpha \to \kappa(\overline{n}))" /> は再帰的なので、<InlineMath math="K" /> は恒真な文の番号の集合に <InlineMath math="m" /> 簡約される。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>停止問題を恒真性の問題へ帰着する。<InlineMath math="\alpha" /> は <InlineMath math="\mathrm{Q}" /> の公理の連言</>}>
                <Fig421m />
            </Figure>

            <p className="leading-relaxed">完全性定理により、恒真な式の集合は再帰的可算です。チャーチの定理と合わせると、恒真でない式の集合は再帰的可算でないことになります。反例となる構造を順に並べる方法はないのです。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (恒真性の次数)">
                <p><InlineMath math="\mathcal{L}_{\mathrm{A}}" /> の恒真な文の番号の集合は、再帰的可算で、<InlineMath math="m" /> 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>恒真な文は、完全性定理と健全性定理により、論理公理だけから証明できる文と一致するので、再帰的可算である。上の例で <InlineMath math="K" /> がこの集合に <InlineMath math="m" /> 簡約されるので、<InlineMath math="m" /> 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">恒真な式に対して、何が手続きでできて何ができないかを整理します。</p>

            <ContentBox type="example" title="Example 3.5-4 (片側の手続き)">
                <p>文 <InlineMath math="\sigma" /> が恒真かを調べるには、証明を順に列挙して <InlineMath math="\sigma" /> が現れるのを待てばよい。恒真なら必ず終わる。恒真でない場合は終わらず、有限の反例モデルを探す方法も、反例が無限モデルにしかない文には使えない。</p>
            </ContentBox>

            <p className="leading-relaxed">否定的な結果の裏側には、判定できる重要な場合があります。</p>

            <ContentBox type="remark" title="決定可能な断片">
                <p>述語記号がすべて1変数の場合や、関数記号がなく、量化子の並びが存在、次いで全称の場合には、充足可能性は判定できます。決定不可能性は、2変数の述語を1つ使えば現れます。自動定理証明の研究は、決定可能な断片と、実用的に有効な探索法を両方調べています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の結果は、数学の問題を機械的に解く夢の限界を示しています。証明を探索する手続きはあっても、失敗を確定する手続きはありません。</p>

            <p className="leading-relaxed">述語論理の限界を確認しました。次の節は理論の内側の限界に戻ります。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Q}" /> を含む無矛盾な理論は、決定可能でない（本質的決定不可能性）。</li>
                    <li>一階述語論理の恒真性は判定できない（チャーチの定理）。</li>
                    <li>恒真な文の全体は、再帰的可算で <InlineMath math="m" /> 完全である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
