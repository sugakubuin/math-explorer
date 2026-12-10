import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HomologicalInterpretationOfIntersectionNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節で定義した交差数は、2つの部分多様体の位置関係を数える、幾何的な量でした。一方、代数的トポロジーでは、閉多様体のホモロジー群に、ポアンカレ双対性とカップ積から、交差形式が定まります。本節では、この2つが一致することを述べ、交差数が、ホモロジー類だけで決まることを確かめます。この見方により、交差数の計算は、位相的な不変量の計算に帰着されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモロジー類と交差形式</h2>

            <p className="leading-relaxed">以下、<InlineMath math="M" /> は、向き付けられた連結な、閉じた <InlineMath math="n" /> 次元多様体とし、整係数のホモロジー・コホモロジーを考えます。向き付けられた閉部分多様体は、基本類を通して、ホモロジー類を定めます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (部分多様体のホモロジー類)">
                <p><InlineMath math="X \subset M" /> を、向き付けられた <InlineMath math="k" /> 次元の閉部分多様体（連結でなくてもよい）とし、包含写像を <InlineMath math="\iota : X \to M" /> とする。<InlineMath math="X" /> の基本類（4-9 代数的トポロジー の Theorem 7.1-1）の像を、次のように書き、<InlineMath math="X" /> の<b>ホモロジー類</b>という。</p>
                <BlockMath math="[X] = \iota_*[X]_X \in H_k(M)" />
                <p>ここで、<InlineMath math="[X]_X" /> は、<InlineMath math="X" /> の基本類で、連結成分ごとの基本類の和である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (トーラス上の円周)">
                <p>トーラス <InlineMath math="T^2 = S^1 \times S^1" /> で、Example 4.1-3 の円周 <InlineMath math="a = S^1 \times \{1\}" />、<InlineMath math="b = \{1\} \times S^1" /> のホモロジー類 <InlineMath math="[a], [b] \in H_1(T^2) \cong \mathbb{Z}^2" /> は、<InlineMath math="H_1" /> の基底である（4-9 代数的トポロジー の Proposition 2.4-4）。また、<InlineMath math="a' = S^1 \times \{-1\}" /> は <InlineMath math="a" /> とホモトピックなので、<InlineMath math="[a'] = [a]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ポアンカレ双対性（4-9 代数的トポロジー の Theorem 7.2-1）により、ホモロジー類からコホモロジー類が定まり、カップ積から、ホモロジー類の間の双線型形式が定まります。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (ホモロジー的な交差形式)">
                <p><InlineMath math="D : H^{n-k}(M) \to H_k(M)" /> を、ポアンカレ双対の同型とする。<InlineMath math="\alpha \in H_k(M)" />、<InlineMath math="\beta \in H_{n-k}(M)" /> に対し、次の整数を、<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> の<b>交差形式</b>という。</p>
                <BlockMath math="\alpha \cdot \beta = \bigl\langle D^{-1}(\alpha) \cup D^{-1}(\beta),\ [M] \bigr\rangle" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (トーラスの交差形式)">
                <p>4-9 代数的トポロジー の Theorem 6.4-1 により、<InlineMath math="H^*(T^2)" /> は、<InlineMath math="H^1" /> の基底 <InlineMath math="x, y" />（<InlineMath math="x^2 = y^2 = 0" />、<InlineMath math="x \cup y = -y \cup x" />）をもつ外積代数である。<InlineMath math="H_1(T^2)" /> の基底 <InlineMath math="[a], [b]" /> に対する交差形式は、<InlineMath math="[a] \cdot [a] = [b] \cdot [b] = 0" /> と、<InlineMath math="[a] \cdot [b] = -[b] \cdot [a] = \pm 1" /> である（符号は、向きの規約による）。これは、Example 4.1-3 の <InlineMath math="I(a, b) = 1" /> と、Example 4.1-5 の <InlineMath math="I(b, a) = -1" /> に合っている。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、幾何的な交差数と、ホモロジー的な交差形式の一致を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (交差数のホモロジー的な解釈)">
                <p><InlineMath math="X, Z \subset M" /> を、向き付けられた閉部分多様体で、<InlineMath math="\dim X = k" />、<InlineMath math="\dim Z = n - k" /> かつ <InlineMath math="X \pitchfork Z" /> とする。このとき、向きの規約を適切にとれば、次が成り立つ。</p>
                <BlockMath math="I(X, Z) = [X] \cdot [Z]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="Z" /> の管状近傍 <InlineMath math="U" />（Theorem 2.3-1 と Corollary 2.3-2）をとる。法束 <InlineMath math="\nu" />（階数 <InlineMath math="k" />）には、向きが定まり、<InlineMath math="\nu" /> のトム類 <InlineMath math="\tau \in H^k(U, U \setminus Z)" /> が存在する（各ファイバーの基本コホモロジー類を、向きの一貫性で貼り合わせたもの）。<InlineMath math="U" /> の外を <InlineMath math="0" /> として、<InlineMath math="\tau" /> を <InlineMath math="H^k(M, M \setminus Z)" /> を経て <InlineMath math="H^k(M)" /> に写した類 <InlineMath math="\tau_Z" /> は、<InlineMath math="D^{-1}[Z]" /> に等しい（これが <InlineMath math="Z" /> のポアンカレ双対の特徴づけである）。</p>
                <p><InlineMath math="\langle \tau_Z, [X] \rangle" /> を計算する。<InlineMath math="X \pitchfork Z" /> なので、<InlineMath math="X \cap U" /> は、<InlineMath math="X \cap Z" /> の各点 <InlineMath math="x" /> の近傍で、<InlineMath math="\nu" /> のファイバーに横断的な <InlineMath math="k" /> 次元の円板である。この円板の上で、トム類はファイバーの基本類として値 <InlineMath math="\pm 1" /> をとり、符号は、Definition 4.1-1 の符号 <InlineMath math="\varepsilon(x)" /> と一致する（向きの規約による）。したがって、<InlineMath math="\displaystyle \langle \tau_Z, [X] \rangle = \sum_x \varepsilon(x) = I(X, Z)" /> となる。</p>
                <p>最後に、<InlineMath math="\langle D^{-1}[X] \cup D^{-1}[Z], [M] \rangle = \langle D^{-1}[Z], [X] \rangle" />（キャップ積とカップ積の関係、4-9 代数的トポロジー の Proposition 7.2-2）に注意すれば、<InlineMath math="I(X, Z) = [X] \cdot [Z]" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面上の曲線で、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 4.2-3 (球面上の2つの大円)">
                <p><InlineMath math="S^2" /> の赤道 <InlineMath math="E" /> と、子午線 <InlineMath math="C" /> は、2点 <InlineMath math="\pm p" /> で横断的に交わる。<InlineMath math="H_1(S^2) = 0" /> なので、Theorem 4.2-1 より <InlineMath math="I(E, C) = [E] \cdot [C] = 0" /> である。実際に、2つの交点の符号は、逆である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交差形式の性質と計算</h2>

            <p className="leading-relaxed">Theorem 4.2-1 から、交差数は、ホモロジー類だけで決まります。これは、Theorem 4.1-2 のホモトピー不変性を、さらに強めたものです。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (交差数のホモロジー不変性)">
                <p><InlineMath math="X, Z, X', Z'" /> を、向き付けられた閉部分多様体とし、<InlineMath math="[X] = [X']" />、<InlineMath math="[Z] = [Z']" /> で、<InlineMath math="X \pitchfork Z" />、<InlineMath math="X' \pitchfork Z'" /> とする。このとき、<InlineMath math="I(X, Z) = I(X', Z')" /> である。特に、<InlineMath math="[X] = 0" /> ならば <InlineMath math="I(X, Z) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 により、両辺は、<InlineMath math="[X] \cdot [Z]" /> と <InlineMath math="[X'] \cdot [Z']" /> に等しく、これらは仮定により一致する。<InlineMath math="[X] = 0" /> のときは、<InlineMath math="[X] \cdot [Z] = 0" /> である（交差形式は双線型）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホモロジー類が0になる典型例を見ます。</p>

            <ContentBox type="example" title="Example 4.2-4 (境界となる部分多様体)">
                <p><InlineMath math="X \subset M" /> が、向き付けられたコンパクトな多様体 <InlineMath math="W \subset M" /> の境界 <InlineMath math="X = \partial W" /> ならば、<InlineMath math="[X] = \partial [W] = 0" /> である。したがって、任意の <InlineMath math="Z \pitchfork X" /> について <InlineMath math="I(X, Z) = 0" /> である。たとえば、<InlineMath math="S^2" /> の赤道 <InlineMath math="E" /> は、半球面の境界なので、<InlineMath math="E" /> と横断的に交わる任意の閉曲線 <InlineMath math="Z" /> に対して <InlineMath math="I(E, Z) = 0" /> である。これは、Example 4.2-3 と整合している。</p>
            </ContentBox>

            <p className="leading-relaxed">交差形式は、ポアンカレ双対性により、非退化です。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (交差形式の非退化性)">
                <p><InlineMath math="M" /> の整係数ホモロジー群が自由とする。このとき、交差形式 <InlineMath math="H_k(M) \times H_{n-k}(M) \to \mathbb{Z}" /> は、完全対（<InlineMath math="\alpha \mapsto (\alpha \cdot -)" /> が <InlineMath math="H_k(M) \to \mathrm{Hom}(H_{n-k}(M), \mathbb{Z})" /> の同型）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ポアンカレ双対 <InlineMath math="D" /> は同型なので、交差形式は、カップ積の形式 <InlineMath math="H^{n-k}(M) \times H^k(M) \to \mathbb{Z}" /> に同型である。これが完全対であることは、4-9 代数的トポロジー の Corollary 7.2-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">曲面の場合に、交差形式を具体的に書きます。</p>

            <ContentBox type="example" title="Example 4.2-5 (種数 g の曲面)">
                <p>向き付けられた閉曲面 <InlineMath math="\Sigma_g" /> では、<InlineMath math="H_1(\Sigma_g) \cong \mathbb{Z}^{2g}" /> で、基底 <InlineMath math="a_1, b_1, \dots, a_g, b_g" />（<InlineMath math="a_i" /> は <InlineMath math="i" /> 番目の穴を囲む円、<InlineMath math="b_i" /> は穴をくぐる円）の交差形式は、<InlineMath math="a_i \cdot b_i = 1" /> と、他の組の積が <InlineMath math="0" /> （反対称）で、次の行列で表される。</p>
                <BlockMath math="J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \oplus \cdots \oplus \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}" />
                <p><InlineMath math="\det J = 1" /> なので、完全対であり、Proposition 4.2-1 と整合している。</p>
            </ContentBox>

            <p className="leading-relaxed">複素多様体の部分多様体では、交差数の符号が、自動的に決まります。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (複素部分多様体の交差の符号)">
                <p><InlineMath math="Y" /> を複素多様体（複素向きをもつ）、<InlineMath math="X, Z \subset Y" /> を、複素部分多様体とし、複素向きを入れる。<InlineMath math="X \pitchfork Z" /> ならば、すべての交点の符号は <InlineMath math="+1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>交点 <InlineMath math="p" /> で、<InlineMath math="T_pX" /> と <InlineMath math="T_pZ" /> は、複素線形部分空間で、<InlineMath math="T_pY = T_pX \oplus T_pZ" /> が成り立つ（次元の和が <InlineMath math="n" /> で横断的）。複素基底 <InlineMath math="(u_1, \dots, u_k)" /> と <InlineMath math="(v_1, \dots, v_m)" /> から作った実基底 <InlineMath math="(u_1, iu_1, \dots, u_k, iu_k)" /> と <InlineMath math="(v_1, iv_1, \dots, v_m, iv_m)" /> は、それぞれ <InlineMath math="T_pX" />、<InlineMath math="T_pZ" /> の複素向きの基底で、並べた基底は、<InlineMath math="T_pY" /> の複素向きの基底そのものである。したがって、符号は <InlineMath math="+1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">複素射影平面の中の直線で、この命題を確かめます。</p>

            <ContentBox type="example" title="Example 4.2-6 (複素射影平面の中の2つの直線)">
                <p><InlineMath math="\mathbb{C}P^2" /> の複素直線 <InlineMath math="L_1 = \{z_0 = 0\}" />、<InlineMath math="L_2 = \{z_1 = 0\}" /> は、<InlineMath math="[0 : 0 : 1]" /> でのみ交わり、横断的である。Proposition 4.2-2 より、<InlineMath math="I(L_1, L_2) = +1" /> である。<InlineMath math="L_1" /> と <InlineMath math="L_2" /> は、<InlineMath math="H_2(\mathbb{C}P^2) \cong \mathbb{Z}" /> の同じ生成元を表すので、<InlineMath math="[L] \cdot [L] = 1" /> となる。これは、<InlineMath math="H^*(\mathbb{C}P^2) = \mathbb{Z}[x]/(x^3)" /> で、<InlineMath math="\langle x^2, [\mathbb{C}P^2] \rangle = 1" /> であること（4-9 代数的トポロジー の Theorem 7.2-2）と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、交差形式の役割を確認します。</p>

            <ContentBox type="remark" title="交差形式の役割">
                <p>交差形式は、多様体の位相を調べる強力な道具です。4次元多様体では、<InlineMath math="H_2" /> 上の対称な交差形式が、同相型をほぼ決めます（フリードマンの定理、§7.3）。また、Proposition 4.2-1 の完全性は、ポアンカレ双対性の言い換えで、<InlineMath math="n" /> を超える次数のホモロジーが消える、という事実の背景にあります。なお、Theorem 4.2-1 の証明は概略のみを与えました。トム類と管状近傍による議論の詳細は、ブレドン『位相幾何学とその幾何的応用』などを参照してください。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>向き付けられた閉部分多様体は、ホモロジー類を定める。ポアンカレ双対性とカップ積から、ホモロジー類の交差形式が定まる。</li>
                    <li>横断的な部分多様体の交差数は、ホモロジー類の交差形式に等しい。したがって、ホモロジー類だけで決まる。</li>
                    <li>交差形式は、ポアンカレ双対性により完全対で、複素部分多様体の交点の符号は、すべて <InlineMath math="+1" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
