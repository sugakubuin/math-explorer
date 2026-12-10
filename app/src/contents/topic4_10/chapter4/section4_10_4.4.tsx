import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SelfIntersectionAndEulerClass() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多様体は、自分自身とは、普通は横断的に交わりません。しかし、少し動かすと横断的になるので、自己交差数を定義できます。この考えをベクトル束に適用すると、零切断の自己交差として、オイラー類が得られます。本節では、自己交差数の性質を調べ、接束のオイラー数が、モース理論を使って、オイラー標数に一致することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己交差数</h2>

            <p className="leading-relaxed">部分多様体の次元が、ちょうど全体の次元の半分のときに、自己交差数を定義します。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (自己交差数)">
                <p><InlineMath math="M" /> を、向き付けられた連結な、閉じた <InlineMath math="2k" /> 次元多様体、<InlineMath math="X \subset M" /> を、向き付けられた <InlineMath math="k" /> 次元の閉部分多様体とし、<InlineMath math="\iota : X \to M" /> を包含写像とする。Definition 4.1-3 の交差数 <InlineMath math="I(\iota, X)" /> を、<InlineMath math="X" /> の<b>自己交差数</b>（self-intersection number）といい、<InlineMath math="X \cdot X" /> と書く。</p>
                <BlockMath math="X \cdot X = I(\iota, X)" />
                <p>具体的には、<InlineMath math="\iota" /> に滑らかにホモトピックで、<InlineMath math="X" /> に横断的な写像 <InlineMath math="f_1 : X \to M" /> をとり（Corollary 1.4-1）、<InlineMath math="f_1" /> と <InlineMath math="X" /> の交点の符号を足し合わせる。</p>
            </ContentBox>

            <p className="leading-relaxed">自己交差数を、積多様体で計算します。</p>

            <ContentBox type="example" title="Example 4.4-1 (積多様体の中の自己交差)">
                <p><InlineMath math="M = S^2 \times S^2" /> の中の <InlineMath math="X = S^2 \times \{p\}" /> を考える。<InlineMath math="f_1(x) = (x, q)" />（<InlineMath math="q \ne p" />）は、<InlineMath math="\iota" /> に滑らかにホモトピックで、<InlineMath math="f_1(X) \cap X = \emptyset" /> である。したがって、<InlineMath math="X \cdot X = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.2-1 から、自己交差数はホモロジー類だけで決まり、ホモロジー的な自己交差形式 <InlineMath math="[X] \cdot [X]" /> に等しいことがわかります。次元の偶奇により、符号の性質が変わります。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (奇数次元の自己交差数)">
                <p>Definition 4.4-1 の状況で、<InlineMath math="k" /> が奇数ならば、<InlineMath math="X \cdot X = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 1.4-2 により、<InlineMath math="X" /> を、<InlineMath math="X" /> に横断的な部分多様体 <InlineMath math="X'" /> に、アイソトピーで動かせる。Theorem 4.1-2 より、<InlineMath math="X \cdot X = I(X', X)" /> であり、これは Theorem 4.2-1 から、<InlineMath math="[X] \cdot [X]" /> に等しい。<InlineMath math="a = D^{-1}[X] \in H^k(M)" /> とおくと、<InlineMath math="X \cdot X = \langle a \cup a, [M] \rangle" /> である。カップ積の次数つき可換性（4-9 代数的トポロジー の Theorem 6.3-1）により、<InlineMath math="a \cup a = (-1)^{k^2} a \cup a" /> である。<InlineMath math="k" /> が奇数のとき、<InlineMath math="2 (a \cup a) = 0" /> で、<InlineMath math="\mathbb{Z}" /> に値をとる整数 <InlineMath math="\langle a \cup a, [M] \rangle" /> は、<InlineMath math="2 \langle a \cup a, [M] \rangle = 0" /> を満たし、<InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">曲面上の曲線で、この命題を確かめます。</p>

            <ContentBox type="example" title="Example 4.4-2 (曲面上の曲線の自己交差数)">
                <p>向き付けられた閉曲面 <InlineMath math="\Sigma" /> 上の、向き付けられた閉曲線 <InlineMath math="C" /> は、<InlineMath math="k = 1" /> が奇数なので、<InlineMath math="C \cdot C = 0" /> である。たとえば、トーラス上の円周 <InlineMath math="a" /> は、平行な円周 <InlineMath math="a'" /> に動かせて、<InlineMath math="a \cap a' = \emptyset" /> であり、確かに <InlineMath math="a \cdot a = 0" /> である（Example 4.1-3）。</p>
            </ContentBox>

            <p className="leading-relaxed">一方、<InlineMath math="k" /> が偶数のときには、自己交差数は、一般に <InlineMath math="0" /> になりません。</p>

            <ContentBox type="example" title="Example 4.4-3 (複素射影空間の中の直線)">
                <p><InlineMath math="\mathbb{C}P^2" /> の複素直線 <InlineMath math="L = \{z_0 = 0\}" /> は <InlineMath math="k = 2" /> 次元の部分多様体で、<InlineMath math="L' = \{z_1 = 0\}" /> も <InlineMath math="L" /> とホモトピックである（Example 4.2-6）。<InlineMath math="L \pitchfork L'" /> で、<InlineMath math="L \cap L'" /> は1点なので、<InlineMath math="L \cdot L = I(L', L) = +1" /> である（Proposition 4.2-2）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー類</h2>

            <p className="leading-relaxed">向き付けられたベクトル束 <InlineMath math="E \to M" /> の、零切断の自己交差を、切断の零点集合として実現します。まず、横断的な切断の存在を示します。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (横断的な切断の存在)">
                <p><InlineMath math="M" /> をコンパクトな多様体、<InlineMath math="E \to M" /> を滑らかなベクトル束とし、<InlineMath math="Z_0 \subset E" /> を零切断の像とする。このとき、<InlineMath math="Z_0" /> に横断的な（切断を <InlineMath math="M \to E" /> の写像とみて）滑らかな切断 <InlineMath math="s" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各点で <InlineMath math="E_x" /> を張る、有限個の切断 <InlineMath math="s_1, \dots, s_N" /> が存在する。実際、<InlineMath math="M" /> をコンパクトとし、局所自明化可能な有限個の開集合 <InlineMath math="U_i" />（<InlineMath math="E|_{U_i} \cong U_i \times \mathbb{R}^r" />）と、従属する1の分割 <InlineMath math="\rho_i" /> をとり、<InlineMath math="\rho_i \cdot e_j" />（<InlineMath math="e_j" /> は <InlineMath math="U_i" /> 上の定数切断）を集めればよい（<InlineMath math="\rho_i(x) > 0" /> となる <InlineMath math="i" /> について、各 <InlineMath math="x" /> で <InlineMath math="\rho_i e_1, \dots, \rho_i e_r" /> が <InlineMath math="E_x" /> の基底になる）。</p>
                <p><InlineMath math="S : M \times \mathbb{R}^N \to E" /> を、<InlineMath math="\displaystyle S(x, a) = \sum_i a_i s_i(x)" /> で定める。零切断の点での <InlineMath math="TE" /> は、<InlineMath math="T_xM \oplus E_x" /> に分解し、<InlineMath math="T Z_0" /> は <InlineMath math="T_xM" /> を含む。<InlineMath math="a" /> 方向の微分は、<InlineMath math="E_x" /> 全体を張るので、<InlineMath math="S \pitchfork Z_0" /> である。Theorem 1.4-1 により、ほとんどすべての <InlineMath math="a" /> について、<InlineMath math="s = S(\cdot, a) \pitchfork Z_0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">横断的な切断の零点集合は、<InlineMath math="n - r" /> 次元の閉部分多様体です。これにホモロジー類を対応させて、オイラー類を定義します。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (オイラー類)">
                <p><InlineMath math="M" /> を、向き付けられた閉じた <InlineMath math="n" /> 次元多様体、<InlineMath math="E \to M" /> を、向き付けられた階数 <InlineMath math="r" /> のベクトル束とし、<InlineMath math="s" /> を、零切断に横断的な切断とする。零点集合 <InlineMath math="Z(s) = s^{-1}(0)" /> は、<InlineMath math="n - r" /> 次元の閉部分多様体で、その法束は、<InlineMath math="ds" /> により <InlineMath math="E|_{Z(s)}" /> と同一視される。<InlineMath math="Z(s)" /> に、「<InlineMath math="Z(s)" /> の向き」と「<InlineMath math="E|_{Z(s)}" /> の向き」をこの順に並べたものが <InlineMath math="M" /> の向きになるように、向きを入れる。このとき、<InlineMath math="E" /> の<b>オイラー類</b>（Euler class）を、次のホモロジー類で定める。</p>
                <BlockMath math="e(E) = [Z(s)] \in H_{n-r}(M)" />
                <p><InlineMath math="r = n" /> のとき、<InlineMath math="Z(s)" /> は有限個の点で、各点に符号 <InlineMath math="\varepsilon(x) = \pm 1" /> がつく。<InlineMath math="e(E)" /> を、これらの符号の和として <InlineMath math="\mathbb{Z}" /> の元とみなし、<InlineMath math="E" /> の<b>オイラー数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-4 (自明束のオイラー類)">
                <p>自明束 <InlineMath math="E = M \times \mathbb{R}^r" /> は、定数切断 <InlineMath math="s \equiv (0, \dots, 0, 1)" /> が、零点をもたないので、<InlineMath math="Z(s) = \emptyset" /> で、<InlineMath math="e(E) = 0" /> である。より一般に、零点をもたない切断をもつベクトル束のオイラー類は、<InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">オイラー類が、切断のとり方によらないことを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (オイラー類の well-definedness)">
                <p><InlineMath math="s_0, s_1" /> を、<InlineMath math="E" /> の、零切断に横断的な2つの切断とする。このとき、<InlineMath math="[Z(s_0)] = [Z(s_1)]" /> が、<InlineMath math="H_{n-r}(M)" /> で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>切断 <InlineMath math="S : M \times [0, 1] \to E" /> を、<InlineMath math="S(x, t) = (1 - t) s_0(x) + t s_1(x)" /> で定める（<InlineMath math="S(x, t) \in E_x" /> を、切断の族とみる）。<InlineMath math="E" /> の、<InlineMath math="M \times [0, 1]" /> への引き戻しの切断として、<InlineMath math="S" /> は、<InlineMath math="t = 0, 1" /> の近傍で零切断に横断的としてよい。Lemma 4.1-1 により、<InlineMath math="S" /> を境界の近傍を保って動かして、零切断に横断的にできる。零点集合 <InlineMath math="W = S^{-1}(0)" /> は、<InlineMath math="M \times [0, 1]" /> の、<InlineMath math="n - r + 1" /> 次元のコンパクトな部分多様体で、境界は <InlineMath math="Z(s_1) \times \{1\} \sqcup (-Z(s_0)) \times \{0\}" /> である（Definition 4.4-2 の向きに関する規約から）。</p>
                <p>したがって、<InlineMath math="W" /> の基本類の境界として、<InlineMath math="[Z(s_1)] - [Z(s_0)] = 0" /> が <InlineMath math="H_{n-r}(M \times [0, 1]) \cong H_{n-r}(M)" /> で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の接束で、オイラー数を計算します。</p>

            <ContentBox type="example" title="Example 4.4-5 (球面の接束のオイラー数)">
                <p><InlineMath math="S^2" /> の接束 <InlineMath math="TS^2" /> の切断として、高さ関数 <InlineMath math="f = x_3" /> の勾配ベクトル場 <InlineMath math="s = \nabla f" /> をとる。<InlineMath math="s" /> の零点は、北極 <InlineMath math="N" /> と南極 <InlineMath math="S" /> である。零点での <InlineMath math="s" /> の微分は、ヘッシアン行列である（Example 3.1-1）。<InlineMath math="N" /> では <InlineMath math="-I_2" />、<InlineMath math="S" /> では <InlineMath math="I_2" /> で、どちらも行列式が <InlineMath math="+1" /> である。したがって、符号は両方とも <InlineMath math="+1" /> で、オイラー数は <InlineMath math="+1 + 1 = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー数とオイラー標数</h2>

            <p className="leading-relaxed">接束のオイラー数が、オイラー標数に一致することを、モース関数の勾配ベクトル場で示します。零点の符号が、モース指数で決まります。</p>

            <ContentBox type="lemma" title="Lemma 4.4-2 (勾配ベクトル場の零点の符号)">
                <p><InlineMath math="f" /> を、向き付けられた多様体 <InlineMath math="M" /> 上のモース関数、<InlineMath math="s = \nabla f" /> を、リーマン計量に関する勾配ベクトル場とする。<InlineMath math="s" /> は、零切断に横断的で、指数 <InlineMath math="\lambda" /> の臨界点 <InlineMath math="p" /> での符号は、次に等しい。</p>
                <BlockMath math="\varepsilon(p) = (-1)^{\lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>臨界点 <InlineMath math="p" /> のまわりの、正規直交な局所座標（計量がユークリッド計量に一致する点 <InlineMath math="p" /> で）をとると、<InlineMath math="s" /> の座標表示は <InlineMath math="\nabla f" /> であり、<InlineMath math="p" /> での微分は、ヘッシアン行列 <InlineMath math="H" /> である。非退化性より <InlineMath math="\det H \ne 0" /> で、<InlineMath math="s \pitchfork Z_0" /> が従う。符号は、<InlineMath math="\mathrm{sgn} \det H" /> で、<InlineMath math="H" /> の負の固有値が <InlineMath math="\lambda" /> 個なので、<InlineMath math="(-1)^\lambda" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題と、モース不等式の系から、次の定理を得ます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (接束のオイラー数)">
                <p><InlineMath math="M" /> を、向き付けられた連結な閉多様体とするとき、接束 <InlineMath math="TM" /> のオイラー数は、オイラー標数に等しい。</p>
                <BlockMath math="e(TM) = \chi(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 3.1-1 により、<InlineMath math="M" /> 上のモース関数 <InlineMath math="f" /> をとり、<InlineMath math="s = \nabla f" /> を、接束の切断とする。Lemma 4.4-2 より、<InlineMath math="s \pitchfork Z_0" /> で、各臨界点の符号は <InlineMath math="(-1)^{\lambda}" /> である。したがって、オイラー数は、次のようになる。</p>
                <BlockMath math="e(TM) = \sum_{p} (-1)^{\mathrm{ind}_p(f)} = \sum_{k=0}^n (-1)^k c_k" />
                <p>Corollary 3.4-1 (3) により、右辺は <InlineMath math="\chi(M)" /> に等しい。オイラー数が切断によらないこと（Theorem 4.4-1）から、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスと球面で、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 4.4-6 (トーラスと球面)">
                <p><InlineMath math="T^2" /> の高さ関数は、指数 <InlineMath math="0, 1, 1, 2" /> の臨界点をもち（Example 3.2-4）、<InlineMath math="e(T T^2) = 1 - 1 - 1 + 1 = 0" /> である。これは、トーラスが、至るところ零でないベクトル場をもつことと整合する。<InlineMath math="S^2" /> では、<InlineMath math="e = 2" /> で、Example 4.4-5 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.4-2 から、奇数次元の多様体と、対角線の自己交差についての結論が得られます。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (オイラー標数と自己交差)">
                <p>(1) <InlineMath math="M" /> が、奇数次元の、向き付けられた閉多様体ならば、<InlineMath math="\chi(M) = 0" /> である。</p>
                <p>(2) <InlineMath math="M" /> が、向き付けられた連結な閉多様体で、<InlineMath math="\Delta \subset M \times M" /> が対角線ならば、次が成り立つ。</p>
                <BlockMath math="\Delta \cdot \Delta = \chi(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>(1) ポアンカレ双対性（4-9 代数的トポロジー の Corollary 7.2-1）により、ベッチ数について <InlineMath math="b_k = b_{n-k}" /> が成り立つ。<InlineMath math="n" /> が奇数のとき、<InlineMath math="k" /> と <InlineMath math="n - k" /> の偶奇は異なるので、<InlineMath math="\chi(M) = \sum (-1)^k b_k" /> の項は、対ごとに打ち消し合い、<InlineMath math="\chi(M) = 0" /> となる。</p>
                <p>(2) 対角線 <InlineMath math="\Delta \cong M" /> の法束は、<InlineMath math="T(M \times M) / T\Delta \cong TM" />（<InlineMath math="(u, v) \mapsto u - v" /> による）である。管状近傍（Theorem 2.3-1）により、<InlineMath math="\Delta" /> の自己交差数は、法束 <InlineMath math="TM" /> の零切断の自己交差数、すなわちオイラー数 <InlineMath math="e(TM)" /> に等しい（向きの規約を適切にとる）。Theorem 4.4-2 より、これは <InlineMath math="\chi(M)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積多様体の対角線で、両方の計算を比べます。</p>

            <ContentBox type="example" title={<span>Example 4.4-7 (<InlineMath math="S^2 \times S^2" /> の対角線)</span>}>
                <p><InlineMath math="M = S^2" /> の対角線 <InlineMath math="\Delta \subset S^2 \times S^2" /> の自己交差数は、<InlineMath math="\chi(S^2) = 2" /> である。一方、<InlineMath math="H_2(S^2 \times S^2) \cong \mathbb{Z}^2" /> の基底 <InlineMath math="A = [S^2 \times \{p\}]" />、<InlineMath math="B = [\{p\} \times S^2]" /> で、<InlineMath math="[\Delta] = A + B" /> と書け、<InlineMath math="A \cdot A = B \cdot B = 0" />、<InlineMath math="A \cdot B = 1" /> から、<InlineMath math="[\Delta] \cdot [\Delta] = 2 A \cdot B = 2" /> となり、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、オイラー類の意味を確認します。</p>

            <ContentBox type="remark" title="オイラー類の意味と一般化">
                <p>オイラー類は、ベクトル束が「ねじれている度合い」を表す、特性類の最初の例です。零点をもたない切断が存在すれば <InlineMath math="e = 0" /> ですが、逆は、一般には成り立ちません。接束の場合には、連結な閉多様体 <InlineMath math="M" /> が、零点をもたないベクトル場をもつことと、<InlineMath math="\chi(M) = 0" /> が同値であることが、第5章のポアンカレ＝ホップの定理（§5.4）から従います。なお、本節では、向き付けられたベクトル束だけを扱いました。向き付けられない場合は、<InlineMath math="\mathbb{Z}/2" /> 係数で、同様の議論ができます（§5.1）。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自己交差数 <InlineMath math="X \cdot X" /> は、<InlineMath math="X" /> を横断的に動かした交差数で、<InlineMath math="k" /> が奇数のとき <InlineMath math="0" /> である。</li>
                    <li>オイラー類は、横断的な切断の零点集合のホモロジー類で、切断のとり方によらない。零切断の自己交差とも見なせる。</li>
                    <li>接束のオイラー数は、オイラー標数に等しい（モース関数の勾配ベクトル場による）。対角線の自己交差数は <InlineMath math="\chi(M)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
