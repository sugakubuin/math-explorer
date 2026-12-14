import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_2 } from '../figures/Figures';

export default function TubularNeighborhoodTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲線のまわりに管（チューブ）を巻くように、部分多様体のまわりには、その法方向のベクトルの束と同じ形の近傍がとれます。これが管状近傍定理で、部分多様体の近くの様子を、ベクトル束の言葉で完全に記述します。部分多様体から、その近傍への滑らかなレトラクションが得られるので、第6章のポントリャーギン＝サームの構成や、§2.4 の近似定理の基礎になります。本節では、ユークリッド空間内のコンパクトな部分多様体について、定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">法束</h2>

            <p className="leading-relaxed">部分多様体 <InlineMath math="X \subset \mathbb{R}^N" /> の各点 <InlineMath math="x" /> で、接空間 <InlineMath math="T_xX" /> に直交するベクトル全体を考えます。これらを集めたものが、法束です。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (法束)">
                <p><InlineMath math="X" /> を <InlineMath math="\mathbb{R}^N" /> の <InlineMath math="k" /> 次元の部分多様体とする。次の集合を、<InlineMath math="X" /> の<b>法束（normal bundle）</b>といい、<InlineMath math="\nu_X" /> または <InlineMath math="\nu" /> と書く。</p>
                <BlockMath math="\nu_X = \{(x, v) \in X \times \mathbb{R}^N : v \perp T_xX\}" />
                <p>各点 <InlineMath math="x" /> でのファイバー <InlineMath math="\nu_x = (T_xX)^\perp" /> は、<InlineMath math="(N - k)" /> 次元のベクトル空間である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (法束の例)">
                <p>(1) 単位球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> では、<InlineMath math="T_xS^n = x^\perp" /> なので、<InlineMath math="\nu_x = \mathbb{R} x" /> である。写像 <InlineMath math="S^n \times \mathbb{R} \to \nu" />、<InlineMath math="(x, t) \mapsto (x, t x)" /> は、双方向に滑らかな対応で、<InlineMath math="\nu" /> は自明な直線束である。</p>
                <p>(2) <InlineMath math="\mathbb{R}^3" /> の、<InlineMath math="xy" /> 平面上の単位円周 <InlineMath math="C = \{(\cos\theta, \sin\theta, 0)\}" /> では、<InlineMath math="T_xC" /> は <InlineMath math="(-\sin\theta, \cos\theta, 0)" /> で張られ、<InlineMath math="\nu_x" /> は、<InlineMath math="e_r = (\cos\theta, \sin\theta, 0)" /> と <InlineMath math="e_3 = (0, 0, 1)" /> で張られる2次元空間である。写像 <InlineMath math="C \times \mathbb{R}^2 \to \nu" />、<InlineMath math="(x, a, b) \mapsto (x, a e_r + b e_3)" /> により、<InlineMath math="\nu" /> は自明な階数2の束である。</p>
            </ContentBox>

            <p className="leading-relaxed">法束が、接束と合わせて自明な束を作る、滑らかなベクトル束であることを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (法束はベクトル束)">
                <p><InlineMath math="X \subset \mathbb{R}^N" /> を <InlineMath math="k" /> 次元の部分多様体とする。<InlineMath math="\nu_X" /> は、<InlineMath math="X \times \mathbb{R}^N" /> の <InlineMath math="N" /> 次元の部分多様体で、<InlineMath math="X" /> 上の階数 <InlineMath math="N - k" /> の滑らかなベクトル束になる。さらに、次の同型が成り立つ。</p>
                <BlockMath math="TX \oplus \nu_X \cong X \times \mathbb{R}^N" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0 \in X" /> のまわりのチャートから、<InlineMath math="x_0" /> の近傍 <InlineMath math="U \subset X" /> 上の、滑らかな <InlineMath math="T X" /> の枠 <InlineMath math="e_1, \ldots, e_k : U \to \mathbb{R}^N" /> が得られる（座標ベクトル場）。標準基底のうち、<InlineMath math="e_1(x_0), \ldots, e_k(x_0)" /> とあわせて <InlineMath math="\mathbb{R}^N" /> の基底になる <InlineMath math="N - k" /> 個 <InlineMath math="\epsilon_{j_1}, \ldots, \epsilon_{j_{N-k}}" /> を選ぶ。この選択は、<InlineMath math="x_0" /> の近傍で、行列式が <InlineMath math="0" /> でないままである。<InlineMath math="e_1, \ldots, e_k, \epsilon_{j_1}, \ldots, \epsilon_{j_{N-k}}" /> に、グラム・シュミットの直交化を施すと、滑らかな正規直交枠 <InlineMath math="\tau_1, \ldots, \tau_k, n_1, \ldots, n_{N-k}" /> が得られる。ここで <InlineMath math="\tau_i" /> は <InlineMath math="T_xX" /> の基底で、<InlineMath math="n_j(x)" /> は <InlineMath math="\nu_x" /> の基底である。</p>
                <p>写像 <InlineMath math="\Psi : U \times \mathbb{R}^{N-k} \to \nu|_U" />、<InlineMath math="\Psi(x, a) = (x, \sum a_j n_j(x))" /> は、全単射で、滑らかである。逆写像は、<InlineMath math="(x, v) \mapsto (x, \langle v, n_j(x) \rangle_j)" /> で、これも滑らかである。したがって、<InlineMath math="\nu|_U" /> は <InlineMath math="X \times \mathbb{R}^N" /> の部分多様体で、<InlineMath math="\Psi" /> は局所自明化である。2つの局所自明化の間の変換は、各点で直交行列を与える滑らかな関数なので、<InlineMath math="\nu" /> は滑らかなベクトル束である（4-6 多様体論 の Theorem 4.1-1）。</p>
                <p>同型 <InlineMath math="TX \oplus \nu_X \to X \times \mathbb{R}^N" /> は、<InlineMath math="(x, w, v) \mapsto (x, w + v)" /> で与えられる。各ファイバーで <InlineMath math="\mathbb{R}^N = T_xX \oplus (T_xX)^\perp" /> なので、全単射な線形写像で、滑らかなので、ベクトル束の同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">管状近傍の存在</h2>

            <p className="leading-relaxed">法ベクトルを、もとの点に加えるという、素朴な写像を考えます。零切断の近くでは、これが微分同相になる、というのが管状近傍定理です。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (管状近傍)">
                <p><InlineMath math="X \subset \mathbb{R}^N" /> を部分多様体とし、<InlineMath math="\nu_\varepsilon = \{(x, v) \in \nu : |v| < \varepsilon\}" /> とおく。次の写像を、<b>端点写像</b>という。</p>
                <BlockMath math="E : \nu \to \mathbb{R}^N, \qquad E(x, v) = x + v" />
                <p>端点写像 <InlineMath math="E" /> の <InlineMath math="\nu_\varepsilon" /> への制限が、<InlineMath math="\mathbb{R}^N" /> の開集合 <InlineMath math="U" /> への微分同相写像であるとき、<InlineMath math="U" /> を <InlineMath math="X" /> の<b>管状近傍（tubular neighborhood）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (球面の管状近傍)">
                <p><InlineMath math="X = S^n \subset \mathbb{R}^{n+1}" /> では、Example 2.3-1 (1) より、<InlineMath math="E(x, tx) = (1 + t) x" /> である（<InlineMath math="|t| < \varepsilon" />）。<InlineMath math="\varepsilon = 1" /> のとき、像は <InlineMath math="\mathbb{R}^{n+1} \setminus \{0\}" /> を含み、<InlineMath math="E" /> は、<InlineMath math="S^n \times (-1, 1) \to \mathbb{R}^{n+1} \setminus \{0\}" />、<InlineMath math="(x, t) \mapsto (1 + t) x" /> という微分同相写像である（逆は <InlineMath math="y \mapsto (y/|y|, |y| - 1)" />）。したがって、<InlineMath math="\varepsilon \le 1" /> として、<InlineMath math="\{1 - \varepsilon < |y| < 1 + \varepsilon\}" /> が管状近傍である。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>円周の管状近傍。</>}>
                <Fig2_3_2 />
            </Figure>

            <p className="leading-relaxed">定理の証明では、端点写像が零切断のまわりで局所微分同相であることと、コンパクト性による単射性の議論を組み合わせます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (管状近傍定理)">
                <p><InlineMath math="X \subset \mathbb{R}^N" /> をコンパクトな部分多様体（境界なし）とする。このとき、ある <InlineMath math="\varepsilon > 0" /> について、端点写像 <InlineMath math="E : \nu_\varepsilon \to U" /> は、<InlineMath math="X" /> を含む開集合 <InlineMath math="U \subset \mathbb{R}^N" /> への微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 2.3-1 より、<InlineMath math="\nu" /> は <InlineMath math="N" /> 次元の多様体で、<InlineMath math="E" /> は滑らかである。零切断 <InlineMath math="(x, 0)" /> での微分を求める。<InlineMath math="T_{(x,0)}\nu = T_xX \oplus \nu_x" /> で、<InlineMath math="dE_{(x,0)}(w, u) = w + u" /> である。これは同型 <InlineMath math="T_xX \oplus (T_xX)^\perp \to \mathbb{R}^N" /> なので、<InlineMath math="dE_{(x,0)}" /> は可逆である。微分が可逆な点の集合は、<InlineMath math="\nu" /> の開集合で、零切断を含む。零切断はコンパクトなので、ある <InlineMath math="\varepsilon_1 > 0" /> について、<InlineMath math="\nu_{\varepsilon_1}" /> がこの開集合に含まれる。したがって、<InlineMath math="E|_{\nu_{\varepsilon_1}}" /> は局所微分同相である（4-6 多様体論 の Theorem 3.1-1）。</p>
                <p><InlineMath math="E" /> が、ある <InlineMath math="\nu_\varepsilon" /> で単射であることを示す。そうでないとすると、<InlineMath math="(x_k, v_k) \ne (y_k, w_k)" />、<InlineMath math="|v_k|, |w_k| < 1/k" /> で、<InlineMath math="x_k + v_k = y_k + w_k" /> となる列がある。<InlineMath math="X" /> がコンパクトなので、部分列で <InlineMath math="x_k \to x" />、<InlineMath math="y_k \to y" /> とする。<InlineMath math="v_k, w_k \to 0" /> より、極限で <InlineMath math="x = y" /> である。<InlineMath math="E" /> は <InlineMath math="(x, 0)" /> の近傍で局所微分同相なので、そこで単射である。<InlineMath math="k" /> が大きいとき、<InlineMath math="(x_k, v_k)" /> と <InlineMath math="(y_k, w_k)" /> はこの近傍に含まれ、<InlineMath math="E" /> の値が等しいので、<InlineMath math="(x_k, v_k) = (y_k, w_k)" /> となって矛盾する。</p>
                <p>したがって、ある <InlineMath math="\varepsilon \le \varepsilon_1" /> で、<InlineMath math="E|_{\nu_\varepsilon}" /> は、単射な局所微分同相写像である。局所微分同相は開写像なので、像 <InlineMath math="U = E(\nu_\varepsilon)" /> は開集合で、<InlineMath math="E : \nu_\varepsilon \to U" /> は、滑らかな全単射で、逆写像も局所的に滑らかなので、微分同相写像である。零切断の像 <InlineMath math="E(x, 0) = x" /> により、<InlineMath math="X \subset U" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">管状近傍から、部分多様体への滑らかなレトラクションが得られます。これが、§2.4 の近似定理で使われる、本質的な道具です。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (滑らかなレトラクション)">
                <p>Theorem 2.3-1 の記号で、<InlineMath math="r = \mathrm{pr}_1 \circ E^{-1} : U \to X" /> は、滑らかな沈め込みで、<InlineMath math="r|_X = \mathrm{id}_X" /> を満たす。また、<InlineMath math="r^{-1}(x) = \{x + v : v \in \nu_x, |v| < \varepsilon\}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E^{-1} : U \to \nu_\varepsilon" /> は滑らかで、<InlineMath math="\mathrm{pr}_1 : \nu \to X" /> も滑らかである。<InlineMath math="E^{-1}" /> は微分同相で、<InlineMath math="\mathrm{pr}_1" /> は沈め込み（局所自明化 <InlineMath math="U \times \mathbb{R}^{N-k}" /> への射影）なので、<InlineMath math="r" /> は沈め込みである。<InlineMath math="x \in X" /> では、<InlineMath math="E(x, 0) = x" /> なので <InlineMath math="r(x) = x" /> である。ファイバーの記述は、<InlineMath math="E" /> の定義から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の場合に、レトラクションを具体的に書き下します。</p>

            <ContentBox type="example" title="Example 2.3-3 (球面のレトラクション)">
                <p><InlineMath math="X = S^n" /> では、Example 2.3-2 より、<InlineMath math="r(y) = y / |y|" /> が、<InlineMath math="\mathbb{R}^{n+1} \setminus \{0\}" /> から <InlineMath math="S^n" /> への滑らかなレトラクションである（<InlineMath math="\varepsilon = 1" />）。ファイバー <InlineMath math="r^{-1}(x) = \{tx : t > 0\}" /> は、原点から出る半直線で、<InlineMath math="x + \nu_x = \mathbb{R} x" /> の、<InlineMath math="|t - 1| < 1" /> の部分に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ユークリッド空間でなく、一般の多様体 <InlineMath math="M" /> の部分多様体 <InlineMath math="X" /> に対しても、管状近傍がとれます。コンパクトな多様体 <InlineMath math="M" /> は、<InlineMath math="\mathbb{R}^N" /> に埋め込める（Theorem 2.1-1）ので、<InlineMath math="M" /> の管状近傍とレトラクション <InlineMath math="r_M" /> を使って、<InlineMath math="M" /> の中の法ベクトルを、<InlineMath math="r_M" /> で押し戻せばよいのです。</p>

            <ContentBox type="corollary" title="Corollary 2.3-2 (部分多様体の管状近傍)">
                <p><InlineMath math="M" /> をコンパクトな多様体（境界なし）、<InlineMath math="X \subset M" /> を部分多様体とする。<InlineMath math="\nu^M_X = \{(x, v) : x \in X,\ v \in T_xM,\ v \perp T_xX\}" /> を、<InlineMath math="M \subset \mathbb{R}^N" /> の内積による、<InlineMath math="M" /> の中での法束とする。このとき、ある <InlineMath math="\varepsilon > 0" /> について、写像 <InlineMath math="E_M(x, v) = r_M(x + v)" /> は、<InlineMath math="\nu^M_{X, \varepsilon}" /> から、<InlineMath math="X" /> を含む <InlineMath math="M" /> の開集合への微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.3-1 を <InlineMath math="M \subset \mathbb{R}^N" /> に適用して、管状近傍 <InlineMath math="U_M" /> とレトラクション <InlineMath math="r_M : U_M \to M" /> を得る。写像 <InlineMath math="(x, v) \mapsto x + v" /> は <InlineMath math="\nu^M_X" /> から <InlineMath math="\mathbb{R}^N" /> への連続写像で、零切断を <InlineMath math="X \subset M \subset U_M" /> に写す。<InlineMath math="X" /> がコンパクトなので、ある <InlineMath math="\varepsilon_1 > 0" /> について、<InlineMath math="|v| < \varepsilon_1" /> ならば <InlineMath math="x + v \in U_M" /> となり、<InlineMath math="E_M" /> が定義される。零切断での微分は <InlineMath math="dE_M(w, u) = d(r_M)_x(w + u) = w + u" /> である（<InlineMath math="w + u \in T_xM" /> で、<InlineMath math="r_M" /> は <InlineMath math="M" /> 上で恒等写像なので、<InlineMath math="T_xM" /> 上で <InlineMath math="d(r_M)_x = \mathrm{id}" />）。これは同型 <InlineMath math="T_xX \oplus \nu^M_x = T_xM" /> である。以後は、Theorem 2.3-1 の証明と同様に、コンパクト性による単射性の議論を行う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">管状近傍の帰結</h2>

            <p className="leading-relaxed">管状近傍は、部分多様体の近くの位相を、部分多様体自身のものに帰着させます。次の命題は、第6章のコボルディズムの議論で、基本的に使われます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (管状近傍の変形レトラクト)">
                <p>Theorem 2.3-1 の管状近傍 <InlineMath math="U" /> について、<InlineMath math="X" /> は <InlineMath math="U" /> の変形レトラクトである。したがって、包含写像 <InlineMath math="X \to U" /> はホモトピー同値で、すべての <InlineMath math="n" /> について <InlineMath math="H_n(X) \cong H_n(U)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H : U \times [0, 1] \to U" /> を、<InlineMath math="H(y, t) = E\bigl(x, (1 - t) v\bigr)" />（ここで <InlineMath math="(x, v) = E^{-1}(y)" />）で定める。これは滑らかで、<InlineMath math="H(\cdot, 0) = \mathrm{id}" />、<InlineMath math="H(\cdot, 1) = r" />、すべての <InlineMath math="t" /> で <InlineMath math="H(x, t) = x" />（<InlineMath math="x \in X" />）である。したがって、<InlineMath math="X" /> は <InlineMath math="U" /> の変形レトラクトで、包含写像はホモトピー同値である。ホモロジーの同型は、ホモトピー同値がホモロジーの同型を導くこと（4-9 代数的トポロジー の Theorem 3.2-2）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">管状近傍の位相を、具体的な部分多様体で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-4 (管状近傍のホモロジー)">
                <p>(1) <InlineMath math="X = S^n" /> の管状近傍 <InlineMath math="U = \{1 - \varepsilon < |y| < 1 + \varepsilon\}" /> は、<InlineMath math="S^n \times (-\varepsilon, \varepsilon)" /> に微分同相で、<InlineMath math="H_k(U) \cong H_k(S^n)" />（<InlineMath math="k = 0, n" /> で <InlineMath math="\mathbb{Z}" />、他で <InlineMath math="0" />）である。</p>
                <p>(2) <InlineMath math="\mathbb{R}^3" /> の円周 <InlineMath math="C" /> の管状近傍 <InlineMath math="U" /> は、Example 2.3-1 (2) より <InlineMath math="C \times D^2" />（中身の詰まったトーラス）に微分同相で、<InlineMath math="H_1(U) \cong H_1(S^1) = \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">管の境界は、法束の球面束で、補空間の境界として現れます。これは、第6章でフレームつき多様体を扱うときに必要になります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (管の境界)">
                <p>Theorem 2.3-1 で、<InlineMath math="0 < \varepsilon' < \varepsilon" /> のとき、<InlineMath math="T = E(\{(x, v) \in \nu : |v| \le \varepsilon'\})" /> は、<InlineMath math="N" /> 次元のコンパクトな境界付き多様体で、境界は <InlineMath math="\partial T = E(\{|v| = \varepsilon'\})" /> である。<InlineMath math="\partial T" /> は、各ファイバーが <InlineMath math="(N - k - 1)" /> 次元球面である球面束で、補集合 <InlineMath math="\mathbb{R}^N \setminus \mathrm{int}\, T" /> も境界付き多様体で、境界は <InlineMath math="\partial T" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\phi = |v|^2 \circ E^{-1} : U \to \mathbb{R}" /> は滑らかで、<InlineMath math="E^{-1}" /> が微分同相なので、<InlineMath math="\phi" /> の臨界点は、<InlineMath math="|v|^2" /> の臨界点、すなわち零切断である。したがって <InlineMath math="\varepsilon'^2 > 0" /> は <InlineMath math="\phi" /> の正則値で、<InlineMath math="\{\phi \le \varepsilon'^2\} = T" /> は、境界 <InlineMath math="\{\phi = \varepsilon'^2\}" /> をもつコンパクトな多様体である（正則値の逆像と、その一方の側が境界付き多様体になること。4-6 多様体論 の Proposition 7.4-2）。ファイバーは <InlineMath math="\{v \in \nu_x : |v| = \varepsilon'\}" /> で、<InlineMath math="(N - k - 1)" /> 次元球面である。補集合についても、同じ正則値 <InlineMath math="\varepsilon'^2" /> の他方の側 <InlineMath math="\{\phi \ge \varepsilon'^2\} \cup (\mathbb{R}^N \setminus U)" /> を考えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、管状近傍の一意性と、コンパクトでない場合について触れておきます。</p>

            <ContentBox type="remark" title="管状近傍の一意性とコンパクトでない場合">
                <p>管状近傍は、<InlineMath math="\varepsilon" /> のとり方を除いて、本質的に一意です。すなわち、2つの管状近傍は、部分多様体を固定する微分同相（のイソトピー）で移り合うことが知られています。また、<InlineMath math="X" /> がコンパクトでない場合は、半径 <InlineMath math="\varepsilon" /> を、点 <InlineMath math="x \in X" /> に依存する正の連続関数 <InlineMath math="\varepsilon(x)" /> に取り替えることで、同じ結論が得られます。管状近傍は、<InlineMath math="X" /> を、そのファイバー束の零切断として、近傍ごとベクトル束の中に実現します。この考え方は、トポロジー全体で基本的で、たとえば、トムの空間（法束のディスク束の境界をつぶしたもの）を使うポントリャーギン＝サームの構成（第6章）の基礎になります。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="X \subset \mathbb{R}^N" /> の法束 <InlineMath math="\nu_X" /> は、接束と合わせて自明な束 <InlineMath math="X \times \mathbb{R}^N" /> を与える、滑らかなベクトル束である。</li>
                    <li>管状近傍定理：コンパクトな部分多様体 <InlineMath math="X" /> に対し、端点写像 <InlineMath math="E(x, v) = x + v" /> は、零切断のまわりの半径 <InlineMath math="\varepsilon" /> の部分から、<InlineMath math="X" /> の開近傍への微分同相写像を与える。</li>
                    <li>これにより、<InlineMath math="X" /> の近傍から <InlineMath math="X" /> への滑らかなレトラクションが得られ、<InlineMath math="X" /> は管状近傍の変形レトラクトである。</li>
                    <li>一般の多様体の部分多様体にも、管状近傍がとれる。管の境界は、法束の球面束である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
