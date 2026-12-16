import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_2 } from '../figures/Figures';

export default function MayerVietorisSequence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">基本群の計算では、空間を2つの開集合の和に分けて、ファン・カンペンの定理で、全体の基本群を求めました。ホモロジーにも、それに対応する計算法があります。マイヤー＝ビートリス完全系列です。空間 <InlineMath math="X" /> が、2つの部分空間 <InlineMath math="A, B" /> の和で、それぞれのホモロジー群と、共通部分のホモロジー群がわかっているとき、<InlineMath math="X" /> のホモロジー群を、完全系列から決定します。本節では、この完全系列を、前章の準備から導き、球面、懸垂（けんすい）、楔和のホモロジー群の計算に使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マイヤー＝ビートリス完全系列</h2>

            <p className="leading-relaxed">空間 <InlineMath math="X" /> の2つの部分集合 <InlineMath math="A, B" /> の内部が、<InlineMath math="X" /> を覆うとします。このとき、小さなチェイン（Proposition 3.5-1）の言葉で、<InlineMath math="C_*(A) + C_*(B)" /> が、<InlineMath math="C_*(X)" /> とホモロジー群が同じです。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (マイヤー＝ビートリス完全系列)">
                <p><InlineMath math="X" /> の部分空間 <InlineMath math="A, B" /> が、<InlineMath math="\mathrm{int}\, A \cup \mathrm{int}\, B = X" /> を満たすとする。このとき、次の完全系列が存在する。</p>
                <BlockMath math="\begin{aligned} \cdots \to H_n(A \cap B) &\xrightarrow{\ \Phi\ } H_n(A) \oplus H_n(B) \\ &\xrightarrow{\ \Psi\ } H_n(X) \\ &\xrightarrow{\ \partial\ } H_{n-1}(A \cap B) \to \cdots \end{aligned}" />
                <p>ここで、<InlineMath math="\Phi(x) = (i_* x, j_* x)" />、<InlineMath math="\Psi(y, z) = k_* y - l_* z" />（<InlineMath math="i, j, k, l" /> は包含写像）である。<InlineMath math="A \cap B \ne \emptyset" /> のとき、すべての <InlineMath math="H" /> を <InlineMath math="\tilde{H}" /> に置き換えた系列も完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>チェイン複体の列 <InlineMath math="0 \to C_*(A \cap B) \xrightarrow{\psi} C_*(A) \oplus C_*(B) \xrightarrow{\varphi} C_*(A) + C_*(B) \to 0" /> を、<InlineMath math="\psi(c) = (c, c)" />、<InlineMath math="\varphi(x, y) = x - y" /> で定める。<InlineMath math="\psi" /> が単射、<InlineMath math="\varphi" /> が全射であることは明らかで、<InlineMath math="\varphi(x, y) = 0" /> は <InlineMath math="x = y \in C_*(A) \cap C_*(B) = C_*(A \cap B)" /> と同値なので、これは短完全系列である。</p>
                <p>Theorem 3.3-2 により、<InlineMath math="H_n(A \cap B) \to H_n(A) \oplus H_n(B) \to H_n(C_*(A) + C_*(B)) \to H_{n-1}(A \cap B)" /> の長完全系列を得る。Proposition 3.5-1（<InlineMath math="\mathcal{U} = \{A, B\}" />）より、<InlineMath math="H_n(C_*(A) + C_*(B)) \to H_n(X)" /> は同型なので、これを置き換えて、求める系列を得る。被約版は、<InlineMath math="A \cap B \ne \emptyset" /> のとき、拡大チェイン複体（<InlineMath math="C_{-1} = \mathbb{Z}" />）に対して、同じ議論を行えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">連結準同型の具体的な形は、次のとおりです。<InlineMath math="z \in Z_n(X)" /> を、<InlineMath math="z = x + y" />（<InlineMath math="x \in C_n(A)" />、<InlineMath math="y \in C_n(B)" />、小さなチェインへの細分を行ったもの）と分解して、<InlineMath math="\partial z = 0" /> から、<InlineMath math="\partial x = -\partial y \in C_{n-1}(A \cap B)" /> が得られ、<InlineMath math="\partial[z] = [\partial x]" /> です。完全系列は、写像と整合します。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (マイヤー＝ビートリス完全系列の自然性)">
                <p><InlineMath math="X = \mathrm{int}\, A \cup \mathrm{int}\, B" />、<InlineMath math="X' = \mathrm{int}\, A' \cup \mathrm{int}\, B'" /> とし、連続写像 <InlineMath math="f : X \to X'" /> が、<InlineMath math="f(A) \subset A'" />、<InlineMath math="f(B) \subset B'" /> を満たすとする。このとき、<InlineMath math="f" /> は、マイヤー＝ビートリス完全系列の間の可換図式を導く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_\#" /> は、短完全系列 <InlineMath math="0 \to C(A \cap B) \to C(A) \oplus C(B) \to C(A) + C(B) \to 0" /> の間の写像を与える（<InlineMath math="f(A \cap B) \subset A' \cap B'" /> による）。Proposition 3.3-1 より、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全系列を、球面の計算に使ってみます。</p>

            <ContentBox type="example" title="Example 4.1-1 (球面のホモロジー群のマイヤー＝ビートリス法による計算)">
                <p><InlineMath math="S^n" /> の南極 <InlineMath math="S" /> と北極 <InlineMath math="N" /> を除いた開集合を、<InlineMath math="A = S^n \setminus \{S\}" />、<InlineMath math="B = S^n \setminus \{N\}" /> とする。<InlineMath math="A, B" /> は、立体射影で <InlineMath math="\mathbb{R}^n" /> と同相で、可縮である。<InlineMath math="A \cap B" /> は、赤道 <InlineMath math="S^{n-1}" /> に変形レトラクトする。被約版のマイヤー＝ビートリス完全系列で、<InlineMath math="\tilde{H}_*(A) = \tilde{H}_*(B) = 0" /> なので、連結準同型 <InlineMath math="\partial : \tilde{H}_k(S^n) \to \tilde{H}_{k-1}(S^{n-1})" /> は同型である。これは、Example 3.5-4 と同じ結論である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">懸垂とホモロジー</h2>

            <p className="leading-relaxed">空間 <InlineMath math="X" /> の両側に錐をつけた空間を懸垂といいます。球面 <InlineMath math="S^n" /> は、赤道 <InlineMath math="S^{n-1}" /> の懸垂とみなせます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (懸垂)">
                <p>空間 <InlineMath math="X" /> に対し、積 <InlineMath math="X \times [0, 1]" /> の、<InlineMath math="X \times \{0\}" /> を1点 <InlineMath math="N" /> に、<InlineMath math="X \times \{1\}" /> を別の1点 <InlineMath math="S" /> につぶした商空間を、<b>懸垂（suspension）</b>といい、<InlineMath math="\Sigma X" /> または <InlineMath math="SX" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (懸垂の例)">
                <p><InlineMath math="\Sigma S^{n-1} \cong S^n" />（赤道 <InlineMath math="S^{n-1}" /> に、上半球と下半球の錐をつけたもの）、<InlineMath math="\Sigma [0,1]" /> は菱形（<InlineMath math="D^2" /> と同相）、<InlineMath math="\Sigma (\text{2点}) \cong S^1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>懸垂の例。</>}>
                <Fig4_1_2 />
            </Figure>

            <p className="leading-relaxed">次に、懸垂で、ホモロジー群の次数がずれることを示します。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (懸垂のホモロジー)">
                <p><InlineMath math="X \ne \emptyset" /> のとき、すべての <InlineMath math="n" /> について、次の同型が成り立つ。</p>
                <BlockMath math="\tilde{H}_n(\Sigma X) \cong \tilde{H}_{n-1}(X)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = \Sigma X \setminus \{S\}" />、<InlineMath math="B = \Sigma X \setminus \{N\}" /> は開集合で、<InlineMath math="A \cup B = \Sigma X" /> である。<InlineMath math="A" /> は、<InlineMath math="(x, t) \mapsto (x, (1-s)t)" /> で、<InlineMath math="N" /> に変形レトラクトし、可縮である。<InlineMath math="B" /> も同様である。<InlineMath math="A \cap B \cong X \times (0, 1)" /> は、<InlineMath math="X" /> にホモトピー同値である。被約版のマイヤー＝ビートリス完全系列 <InlineMath math="\tilde{H}_n(A) \oplus \tilde{H}_n(B) \to \tilde{H}_n(\Sigma X) \to \tilde{H}_{n-1}(A \cap B) \to \tilde{H}_{n-1}(A) \oplus \tilde{H}_{n-1}(B)" /> で、両端が0なので、<InlineMath math="\partial : \tilde{H}_n(\Sigma X) \to \tilde{H}_{n-1}(A \cap B) \cong \tilde{H}_{n-1}(X)" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楔和のホモロジー</h2>

            <p className="leading-relaxed">2つの空間を1点で貼り合わせた楔和のホモロジー群は、被約ホモロジー群の直和になります。基点が、可縮な近傍をもつことを仮定します（有限 CW 複体の0次元胞体では、成り立ちます。Example 3.5-3 (2)）。</p>

            <ContentBox type="proposition" title="Proposition 4.1-3 (楔和のホモロジー)">
                <p><InlineMath math="x_0 \in X" />、<InlineMath math="y_0 \in Y" /> が、それぞれ、1点に強変形レトラクトする開近傍 <InlineMath math="U \subset X" />、<InlineMath math="W \subset Y" /> をもつとする。このとき、すべての <InlineMath math="n" /> で、次の同型が成り立つ。</p>
                <BlockMath math="\tilde{H}_n(X \vee Y) \cong \tilde{H}_n(X) \oplus \tilde{H}_n(Y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \vee Y" /> の開集合 <InlineMath math="A = X \vee W" />、<InlineMath math="B = U \vee Y" /> をとる。<InlineMath math="A \cup B = X \vee Y" /> で、<InlineMath math="A \cap B = U \vee W" /> は、1点に変形レトラクトするので、可縮である。また、<InlineMath math="A = X \vee W" /> は、<InlineMath math="W" /> を <InlineMath math="y_0" /> へ縮めることで、<InlineMath math="X" /> にホモトピー同値で、<InlineMath math="B" /> は <InlineMath math="Y" /> にホモトピー同値である。被約版のマイヤー＝ビートリス完全系列で、<InlineMath math="\tilde{H}_*(A \cap B) = 0" /> なので、<InlineMath math="\tilde{H}_n(A) \oplus \tilde{H}_n(B) \to \tilde{H}_n(X \vee Y)" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、具体的な空間に適用します。</p>

            <ContentBox type="example" title="Example 4.1-3 (楔和の例)">
                <p><InlineMath math="S^1 \vee S^1" /> では、<InlineMath math="\tilde{H}_1 = \mathbb{Z}^2" /> で、他は0である。一般に、<InlineMath math="m" /> 個の <InlineMath math="n" /> 次元球面の楔和 <InlineMath math="\displaystyle \bigvee_m S^n" /> では、<InlineMath math="\tilde{H}_n = \mathbb{Z}^m" /> で、他は0である（Theorem 3.5-3 を使う）。<InlineMath math="S^n \vee S^m" />（<InlineMath math="n \ne m" />）では、<InlineMath math="\tilde{H}_n = \tilde{H}_m = \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の計算を踏まえて、基本群の場合との違いを確認します。</p>

            <ContentBox type="remark" title="ファン・カンペンの定理との比較">
                <p>マイヤー＝ビートリス完全系列は、基本群のファン・カンペンの定理（3-13 位相幾何学 の Theorem 4.2-1）の、ホモロジー版です。基本群では、<InlineMath math="\pi_1(A) * \pi_1(B)" /> の、融合積としての記述でしたが、ホモロジーでは、完全系列になります。基本群は、非可換群になりうるので、計算が難しい一方、ホモロジー群は、アーベル群で、連結準同型を含む完全系列から、ほぼ機械的に決まります。完全系列だけでは、拡大の問題（群の拡大の仕方）が残ることがあり、その場合は、個別の考察が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内部が <InlineMath math="X" /> を覆う <InlineMath math="A, B" /> に対し、マイヤー＝ビートリス完全系列が成り立つ（Theorem 4.1-1）。</li>
                    <li>この完全系列は、写像に関して自然である（Proposition 4.1-1）。</li>
                    <li>懸垂は、被約ホモロジーの次数を1つ上げる（Proposition 4.1-2）。</li>
                    <li>楔和の被約ホモロジーは、直和である（Proposition 4.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
