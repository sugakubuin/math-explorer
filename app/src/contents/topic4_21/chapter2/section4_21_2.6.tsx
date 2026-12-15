import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421h } from '../figures/Figures';

export default function ArithmeticalHierarchy() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">再帰的可算集合は、再帰的な述語の前に存在量化子を1つ付けて定義できました。量化子を2つ、3つと交互に付けると、より複雑な集合が定義できます。この複雑さの段階が算術的階層です。</p>

            <p className="leading-relaxed">「すべての入力で停止する」という性質は、「どの入力にも、停止するステップ数が存在する」と書けます。全称と存在が1回ずつ交代しています。こうした形を数えることで、問題の難しさを定義の式から読み取れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">階層の定義</h2>

            <p className="leading-relaxed">量化子の並びの形によって、2系列の類を定めます。</p>

            <ContentBox type="definition" title="Definition 2.6-1 (算術的階層)">
                <p><InlineMath math="n \geq 1" /> とする。再帰的な述語 <InlineMath math="R" /> により次の形で書ける集合 <InlineMath math="A" /> の全体を <InlineMath math="\Sigma_n" /> とする。量化子は <InlineMath math="n" /> 個で、存在と全称が交互に並ぶ。</p>
                <BlockMath math="x \in A \iff \exists y_1 \forall y_2 \cdots Q y_n \, R(x, \vec{y})" />
                <p className="mt-2">全称から始まる同様の形の全体を <InlineMath math="\Pi_n" /> とし、<InlineMath math="\Delta_n = \Sigma_n \cap \Pi_n" /> とする。<InlineMath math="\Sigma_0 = \Pi_0" /> は再帰的集合の全体とする。この分類を<b>算術的階層</b>（arithmetical hierarchy）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-1 (身近な集合の位置)">
                <p><InlineMath math="K" /> は <InlineMath math="\exists s \, T_1(x, x, s)" /> だから <InlineMath math="\Sigma_1" /> である。<InlineMath math="\mathrm{Tot}" /> は <InlineMath math="\forall y \exists s \, T_1(x, y, s)" /> だから <InlineMath math="\Pi_2" /> である。<InlineMath math="\mathrm{Fin} = \{ x : W_x \text{ is finite} \}" /> は <InlineMath math="\exists m \forall y \forall s \, (T_1(x, y, s) \to y \leq m)" /> と書ける。同じ種類の量化子は1つにまとめられるので <InlineMath math="\Sigma_2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">分類を使うには、類がどの操作で閉じているかを知る必要があります。</p>

            <ContentBox type="proposition" title="Proposition 2.6-1 (階層の基本性質)">
                <p><InlineMath math="n \geq 1" /> とする。<InlineMath math="\Sigma_n" /> と <InlineMath math="\Pi_n" /> は、和集合、共通部分、有界な量化、<InlineMath math="m" /> 簡約で閉じる。<InlineMath math="A \in \Sigma_n" /> は補集合が <InlineMath math="\Pi_n" /> に属することと同値である。さらに <InlineMath math="\Sigma_n \cup \Pi_n \subseteq \Delta_{n+1}" /> である。また、<InlineMath math="\Sigma_1" /> は再帰的可算集合の全体で、<InlineMath math="\Delta_1" /> は再帰的集合の全体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和と共通部分は、2つの定義の同じ位置の量化子を、組をとって1つにまとめればよい。変数名を分ければ量化子は外へ出せる。有界な全称量化は <InlineMath math="\forall z < k \, \exists y \, Q(z, y) \iff \exists c \, \forall z < k \, Q(z, (c)_z)" /> により存在量化の内側へ移せるので、<InlineMath math="n" /> の帰納法でよい（有界な存在量化はその双対である）。<InlineMath math="m" /> 簡約は <InlineMath math="R" /> に簡約の関数を代入する。補集合は否定を内側へ移せば量化子が入れ替わる。包含は、現れない変数の量化子を前後に付け足せば形がそろう。<InlineMath math="\Sigma_1" /> は前節の特徴づけ、<InlineMath math="\Delta_1" /> はポストの定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基本性質を使って、具体的な集合がその段で最も難しいことを示します。</p>

            <ContentBox type="example" title="Example 2.6-2 (全域性の完全性)">
                <p>任意の <InlineMath math="A \in \Pi_2" /> を <InlineMath math="x \in A \iff \forall y \exists z \, R(x, y, z)" /> と書く。パラメータ定理により <InlineMath math="\varphi_{r(x)}(y) \simeq \mu z \, R(x, y, z)" /> となる <InlineMath math="r" /> がある。<InlineMath math="x \in A \iff r(x) \in \mathrm{Tot}" /> だから、<InlineMath math="A \leq_m \mathrm{Tot}" /> である。<InlineMath math="\mathrm{Tot}" /> は <InlineMath math="\Pi_2" /> の中で <InlineMath math="m" /> 完全である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">階層定理とポストの定理</h2>

            <p className="leading-relaxed">各段に、本当に新しい集合があるかを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (階層定理)">
                <p>各 <InlineMath math="n \geq 1" /> について、<InlineMath math="\Sigma_n" /> に属して <InlineMath math="\Pi_n" /> に属さない集合がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> が奇数のとき、最後の量化子は存在なので、原始再帰的な標準形を使って <InlineMath math="U(e, x) \iff \exists y_1 \forall y_2 \cdots \exists y_n \, T_{n}(e, x, y_1, \dots, y_n)" /> の形の式をとる。偶数のときは最後が全称なので、<InlineMath math="T_n" /> の否定を使う。再帰的な <InlineMath math="R(x, \vec{y})" /> の最後の量化を考えれば、任意の <InlineMath math="\Sigma_n" /> 集合はある <InlineMath math="e" /> で <InlineMath math="\{ x : U(e, x) \}" /> と表せる。<InlineMath math="D = \{ x : U(x, x) \}" /> は <InlineMath math="\Sigma_n" /> に属する。<InlineMath math="D \in \Pi_n" /> なら補集合が <InlineMath math="\Sigma_n" /> に属し、ある <InlineMath math="e" /> で <InlineMath math="\{ x : U(e, x) \}" /> と書ける。<InlineMath math="x = e" /> とおくと <InlineMath math="e \notin D \iff e \in D" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の内容を、最初の段で確かめます。</p>

            <ContentBox type="example" title="Example 2.6-3 (停止集合の位置)">
                <p><InlineMath math="n = 1" /> の <InlineMath math="D" /> は <InlineMath math="K" /> であり、<InlineMath math="K \in \Sigma_1 \setminus \Pi_1" /> である。これは <InlineMath math="K" /> が再帰的可算で補集合がそうでないという事実にほかならない。同様に <InlineMath math="\mathrm{Tot}" /> の補集合は <InlineMath math="\Sigma_2" /> に属するが <InlineMath math="\Pi_2" /> には属さない。</p>
            </ContentBox>

            <Figure label="Figure 2.6-1" caption={<>算術的階層の包含関係。下から上へ量化子が増える</>}>
                <Fig421h />
            </Figure>

            <p className="leading-relaxed">量化子の個数は、ジャンプの回数と正確に対応します。</p>

            <ContentBox type="theorem" title="Theorem 2.6-2 (ポストの階層定理)">
                <p>各 <InlineMath math="n \geq 0" /> について、<InlineMath math="\Sigma_{n+1}" /> は <InlineMath math="\emptyset^{(n)}" /> を神託として再帰的可算な集合の全体に一致し、<InlineMath math="\emptyset^{(n+1)}" /> は <InlineMath math="\Sigma_{n+1}" /> の中で <InlineMath math="m" /> 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> の帰納法で示す。<InlineMath math="n = 0" /> は前の結果である。<InlineMath math="n \geq 1" /> とし、<InlineMath math="B = \emptyset^{(n)}" /> は帰納法の仮定により <InlineMath math="\Sigma_n" /> で <InlineMath math="m" /> 完全とする。</p>
                <p className="mt-2"><InlineMath math="A" /> が <InlineMath math="B" /> を神託として再帰的可算、すなわち <InlineMath math="A = \mathrm{dom} \, \Phi_e^B" /> なら、使用原理により <InlineMath math="x \in A \iff \exists s, \sigma \, (T^{\ast}(e, x, s, \sigma), \ \sigma \subset \chi_B)" /> である。<InlineMath math="\sigma \subset \chi_B" /> は、有界個の「<InlineMath math="i \in B" />」と「<InlineMath math="i \notin B" />」の組合せなので、<InlineMath math="\Sigma_n" /> と <InlineMath math="\Pi_n" /> の述語を「かつ」で結んだものになり、<InlineMath math="\Delta_{n+1}" /> に属する。よって <InlineMath math="A \in \Sigma_{n+1}" /> である。逆に <InlineMath math="A \in \Sigma_{n+1}" /> なら <InlineMath math="x \in A \iff \exists y \, R(x, y)" />（<InlineMath math="R \in \Pi_n" />）である。<InlineMath math="R" /> の否定は <InlineMath math="\Sigma_n" /> なので <InlineMath math="B" /> に <InlineMath math="m" /> 簡約でき、<InlineMath math="R \leq_T B" /> である。<InlineMath math="y" /> を順に試せば、<InlineMath math="A" /> は <InlineMath math="B" /> を神託として再帰的可算である。</p>
                <p className="mt-2">最後に、<InlineMath math="B' = \emptyset^{(n+1)}" /> は <InlineMath math="B" /> を神託として再帰的可算だから <InlineMath math="\Sigma_{n+1}" /> に属する。<InlineMath math="B" /> を神託として再帰的可算な集合 <InlineMath math="A = \mathrm{dom} \, \Phi_e^B" /> は、「入力を無視して <InlineMath math="\Phi_e^B(x)" /> を実行する」番号を使って <InlineMath math="A \leq_m B'" /> となる。よって <InlineMath math="B'" /> は <InlineMath math="m" /> 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例では、神託とジャンプの言葉で全域性の位置を読み直します。</p>

            <ContentBox type="example" title="Example 2.6-4 (全域性と2回目のジャンプ)">
                <p><InlineMath math="\mathrm{Tot}" /> の補集合は <InlineMath math="\Sigma_2" /> なので、<InlineMath math="\emptyset''" /> に <InlineMath math="m" /> 簡約できる。したがって <InlineMath math="\mathrm{Tot} \leq_T \emptyset''" /> である。停止問題の神託があっても、全域性は1回の問い合わせの列では判定しきれず、もう1段のジャンプが必要になる。</p>
            </ContentBox>

            <p className="leading-relaxed">階層は、自然数の構造で論理式がどこまで表現できるかという問いにも結び付きます。</p>

            <ContentBox type="remark" title="論理式との関係">
                <p>自然数の構造で、加法と乗法を使った論理式で定義できる集合は、算術的階層のどこかの段に属します。表現定理により逆も成り立ちます。一方、真な算術の文の番号の集合は、どの段にも属しません。これはタルスキの定理の計算論的な形です。</p>
            </ContentBox>

            <p className="leading-relaxed">量化子の個数とジャンプの回数の対応が、この節の中心でした。</p>

            <p className="leading-relaxed">量化子を数える見方は、この後の章でも役立ちます。</p>

            <p className="leading-relaxed">この節の分類は、問題の難しさを測る物差しになります。ある性質が何段目にあるかは、定義の式を量化子の形に直すだけで上から見積もれます。下からの見積もりには、その段で最も難しい集合を簡約で埋め込みます。停止問題や全域性はその基本例で、次の節では整数論の方程式の問題が最初の段にちょうど収まることを見ます。</p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>算術的階層は、再帰的な述語に付く量化子の交代の回数で集合を分類する。</li>
                    <li>階層定理により、各段は真に広がる。</li>
                    <li><InlineMath math="\Sigma_{n+1}" /> は <InlineMath math="\emptyset^{(n)}" /> を神託として再帰的可算な集合の全体で、<InlineMath math="\emptyset^{(n+1)}" /> が <InlineMath math="m" /> 完全である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
