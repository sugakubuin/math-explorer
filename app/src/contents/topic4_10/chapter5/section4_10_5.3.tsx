import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_3 } from '../figures/Figures';

export default function IndexOfVectorFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベクトル場の零点のまわりを一周すると、ベクトルの向きは、何回か回転します。この回転数が、零点の指数です。たとえば、湧き出し口や吸い込み口の指数は <InlineMath math="+1" />、峠のような零点の指数は <InlineMath math="-1" /> です。本節では、指数を写像度として定義し、局所座標によらないことを示し、零点の指数の総和が、境界での写像度に等しいことを確かめます。これが、次節のポアンカレ＝ホップの定理の準備になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">孤立した零点の指数</h2>

            <p className="leading-relaxed">まず、<InlineMath math="\mathbb{R}^n" /> の開集合上のベクトル場で、孤立した零点を考えます。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (零点の指数)">
                <p><InlineMath math="U \subset \mathbb{R}^n" /> を開集合、<InlineMath math="v : U \to \mathbb{R}^n" /> を滑らかなベクトル場、<InlineMath math="p \in U" /> を、<InlineMath math="v" /> の孤立した零点とする。<InlineMath math="\varepsilon > 0" /> を、閉球 <InlineMath math="\bar{B}_\varepsilon(p) \subset U" /> が、<InlineMath math="p" /> 以外に零点を含まないようにとる。球面 <InlineMath math="S_\varepsilon(p) = \partial B_\varepsilon(p)" /> は、<InlineMath math="p" /> を中心とする球面で、標準の向きをもつ。写像 <InlineMath math="v / |v| : S_\varepsilon(p) \to S^{n-1}" /> の写像度を、<InlineMath math="p" /> での <InlineMath math="v" /> の<b>指数</b>（index）といい、<InlineMath math="\mathrm{ind}_p(v)" /> と書く。</p>
                <BlockMath math="\mathrm{ind}_p(v) = \deg\left( \frac{v}{|v|} \Big|_{S_\varepsilon(p)} \right)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (平面上の簡単な零点)">
                <p><InlineMath math="\mathbb{R}^2 = \mathbb{C}" /> 上で、原点が零点の、次のベクトル場の指数を求める。</p>
                <p>(1) <InlineMath math="v(z) = z" />（湧き出し口）。<InlineMath math="v / |v| = z / |z|" /> は、<InlineMath math="S^1_\varepsilon \to S^1" /> の恒等写像（同一視）で、指数は <InlineMath math="+1" /> である。</p>
                <p>(2) <InlineMath math="v(z) = \bar{z}" />（峠）。<InlineMath math="v / |v| = \bar{z} / |z|" /> は、<InlineMath math="e^{i\theta} \mapsto e^{-i\theta}" /> で、写像度は <InlineMath math="-1" /> である。</p>
                <p>(3) <InlineMath math="v(z) = z^k" />。<InlineMath math="e^{i\theta} \mapsto e^{ik\theta}" /> で、指数は <InlineMath math="k" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">指数が、<InlineMath math="\varepsilon" /> のとり方によらないことは、ホモトピー不変性から従います。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (指数の well-definedness)">
                <p>Definition 5.3-1 の <InlineMath math="\mathrm{ind}_p(v)" /> は、<InlineMath math="\varepsilon" /> のとり方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 < \varepsilon_1 < \varepsilon_2" /> を、条件を満たす2つの半径とする。<InlineMath math="W = \bar{B}_{\varepsilon_2}(p) \setminus B_{\varepsilon_1}(p)" /> は、境界 <InlineMath math="S_{\varepsilon_2}(p) \sqcup S_{\varepsilon_1}(p)" /> をもつ、コンパクトな <InlineMath math="n" /> 次元多様体で、<InlineMath math="v / |v|" /> は、<InlineMath math="W" /> 全体で定義される。<InlineMath math="W" /> の境界の向きは、<InlineMath math="S_{\varepsilon_2}" /> では標準で、<InlineMath math="S_{\varepsilon_1}" /> では逆である。Proposition 5.1-2 (2) を、<InlineMath math="M = \partial W" />（連結でなくてもよい）に適用して、<InlineMath math="\deg(v / |v|\, |_{S_{\varepsilon_2}}) - \deg(v / |v|\, |_{S_{\varepsilon_1}}) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非退化な零点では、指数は、微分の行列式の符号で決まります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (非退化な零点の指数)">
                <p><InlineMath math="p" /> を、<InlineMath math="v" /> の零点とし、<InlineMath math="dv_p : \mathbb{R}^n \to \mathbb{R}^n" /> が可逆とする（非退化）。このとき、<InlineMath math="p" /> は孤立した零点で、次が成り立つ。</p>
                <BlockMath math="\mathrm{ind}_p(v) = \mathrm{sgn} \det dv_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>逆関数定理により、<InlineMath math="v" /> は <InlineMath math="p" /> の近傍で単射なので、<InlineMath math="p" /> は孤立した零点である。<InlineMath math="A = dv_p" /> とし、<InlineMath math="v(x) = A(x - p) + o(|x - p|)" /> と書く。<InlineMath math="v_t(x) = (1 - t) v(x) + t A(x - p)" /> は、<InlineMath math="\varepsilon" /> が十分小さいとき、<InlineMath math="S_\varepsilon(p)" /> 上で零点をもたず（<InlineMath math="|A(x-p)| \ge c \varepsilon" /> で、誤差は <InlineMath math="o(\varepsilon)" />）、<InlineMath math="v / |v|" /> から <InlineMath math="A(x - p) / |A(x - p)|" /> への滑らかなホモトピーを与える。後者 <InlineMath math="\alpha(u) = Au / |Au|" />（<InlineMath math="u \in S^{n-1}" />）の写像度を計算する。<InlineMath math="y \in S^{n-1}" /> に対し、<InlineMath math="\alpha(u) = y" /> の解は、<InlineMath math="u = A^{-1} y / |A^{-1} y|" /> の1点だけである。そこでの微分は、<InlineMath math="T_uS^{n-1} \to T_yS^{n-1}" /> の写像 <InlineMath math="w \mapsto P_y (A w) / |Au|" />（<InlineMath math="P_y" /> は <InlineMath math="y^{\perp}" /> への射影）で、基底 <InlineMath math="(u, w_1, \dots, w_{n-1})" /> に対して、<InlineMath math="A" /> の像 <InlineMath math="(Au, Aw_1, \dots)" /> と、<InlineMath math="(y, P_y A w_1, \dots)" /> が同じ向きを定めることから、符号は <InlineMath math="\mathrm{sgn} \det A" /> となる。したがって、<InlineMath math="\deg \alpha = \mathrm{sgn} \det A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">モース関数の勾配ベクトル場で、指数を計算します。</p>

            <ContentBox type="example" title="Example 5.3-2 (勾配ベクトル場の指数)">
                <p>モース関数 <InlineMath math="f" /> の非退化な臨界点 <InlineMath math="p" />（指数 <InlineMath math="\lambda" />）で、勾配ベクトル場 <InlineMath math="\nabla f" /> の微分は、ヘッシアン行列 <InlineMath math="H" /> で、<InlineMath math="\det H" /> の符号は <InlineMath math="(-1)^\lambda" /> である。したがって、Proposition 5.3-2 から、<InlineMath math="\mathrm{ind}_p(\nabla f) = (-1)^\lambda" /> を得る（Lemma 4.4-2 と整合する）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多様体上の指数と総和</h2>

            <p className="leading-relaxed">指数を多様体上のベクトル場に拡張するには、局所座標のとり方によらないことを確かめる必要があります。</p>


            <ContentBox type="proposition" title="Proposition 5.3-3 (座標変換と指数)">
                <p><InlineMath math="\phi : U \to V" /> を、<InlineMath math="\mathbb{R}^n" /> の開集合の間の微分同相、<InlineMath math="v" /> を <InlineMath math="U" /> 上のベクトル場で、<InlineMath math="p" /> を孤立した零点とする。<InlineMath math="v" /> の <InlineMath math="\phi" /> による押し出し <InlineMath math="\phi_* v(\phi(x)) = d\phi_x\, v(x)" /> について、次が成り立つ。</p>
                <BlockMath math="\mathrm{ind}_{\phi(p)}(\phi_* v) = \mathrm{ind}_p(v)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="L = d\phi_p" /> とし、<InlineMath math="\psi = v / |v| : S_\varepsilon(p) \to S^{n-1}" /> とおく。<InlineMath math="v_t(x) = d\phi_{p + t(x - p)}\, v(x)" /> は、<InlineMath math="\varepsilon" /> が小さければ零点をもたず、<InlineMath math="t = 1" /> が <InlineMath math="\phi_*v \circ \phi" />、<InlineMath math="t = 0" /> が <InlineMath math="Lv" /> に対応する。したがって、<InlineMath math="(\phi_* v \circ \phi) / |\cdot|" /> は、<InlineMath math="\hat{L} \circ \psi" />（<InlineMath math="\hat{L}(u) = Lu / |Lu|" />）に滑らかにホモトピックで、写像度は、Proposition 5.3-2 の計算より <InlineMath math="\mathrm{sgn} \det L \cdot \mathrm{ind}_p(v)" /> である。</p>
                <p>一方、この写像は、<InlineMath math="\phi|_{S_\varepsilon} : S_\varepsilon(p) \to \phi(S_\varepsilon(p))" /> と、<InlineMath math="\phi_*v / |\phi_*v|" /> の <InlineMath math="\phi(S_\varepsilon(p))" /> への制限の合成である。前者の写像度は <InlineMath math="\mathrm{sgn} \det L" />、後者は、<InlineMath math="\phi(S_\varepsilon(p))" /> が <InlineMath math="\phi(p)" /> を囲む超曲面であることと、Proposition 5.3-1 と同じ議論（間の領域に零点がない）から <InlineMath math="\mathrm{ind}_{\phi(p)}(\phi_* v)" /> に等しい。写像度の積の公式（Proposition 5.1-2 (1)）から、<InlineMath math="\mathrm{sgn}\det L \cdot \mathrm{ind}_{\phi(p)}(\phi_*v) = \mathrm{sgn} \det L \cdot \mathrm{ind}_p(v)" /> を得て、<InlineMath math="\mathrm{sgn} \det L = \pm 1" /> で割れば、結論になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 5.3-3 により、多様体上のベクトル場の零点の指数を、局所座標を使って定義できます。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (多様体上のベクトル場の指数)">
                <p><InlineMath math="M" /> を <InlineMath math="n" /> 次元多様体、<InlineMath math="v" /> を <InlineMath math="M" /> 上のベクトル場、<InlineMath math="p" /> を孤立した零点とする。<InlineMath math="p" /> のまわりの局所座標 <InlineMath math="\varphi : U \to \mathbb{R}^n" /> をとり、<InlineMath math="\varphi_* v" /> の <InlineMath math="\varphi(p)" /> での指数を、<InlineMath math="v" /> の <InlineMath math="p" /> での<b>指数</b>という。</p>
                <BlockMath math="\mathrm{ind}_p(v) = \mathrm{ind}_{\varphi(p)}(\varphi_* v)" />
                <p>Proposition 5.3-3 により、これは、座標のとり方（向きを含む）によらない。</p>
            </ContentBox>

            <p className="leading-relaxed">球面上の例で、指数を計算します。</p>

            <ContentBox type="example" title="Example 5.3-3 (球面の回転場)">
                <p><InlineMath math="S^2" /> 上の、<InlineMath math="z" /> 軸のまわりの回転を生成するベクトル場 <InlineMath math="v(x, y, z) = (-y, x, 0)" /> は、北極と南極で零になる。北極の近くでは、<InlineMath math="(x, y)" /> が座標で、<InlineMath math="v = (-y, x)" /> は <InlineMath math="iz" /> に当たり、微分行列は <InlineMath math="\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />（行列式 <InlineMath math="1" />）なので、指数は <InlineMath math="+1" /> である。南極の近くでは、座標 <InlineMath math="(x, -y)" /> をとると、<InlineMath math="v" /> は同様に回転場で、指数は <InlineMath math="+1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>球面の回転場の零点。</>}>
                <Fig5_3_3 />
            </Figure>

            <p className="leading-relaxed">最後に、領域上の零点の指数の総和が、境界での写像度で決まることを示します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (指数の総和公式)">
                <p><InlineMath math="D \subset \mathbb{R}^n" /> を、境界 <InlineMath math="\partial D" /> が滑らかな、コンパクトな <InlineMath math="n" /> 次元部分多様体とし、<InlineMath math="v" /> を、<InlineMath math="D" /> の近傍で定義された滑らかなベクトル場で、<InlineMath math="\partial D" /> 上に零点をもたず、<InlineMath math="D" /> の内部に有限個の零点 <InlineMath math="p_1, \dots, p_m" /> をもつものとする。このとき、<InlineMath math="\partial D" /> に境界の向きを入れて、次が成り立つ。</p>
                <BlockMath math="\sum_{i=1}^m \mathrm{ind}_{p_i}(v) = \deg\left( \frac{v}{|v|} \Big|_{\partial D} : \partial D \to S^{n-1} \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="p_i" /> のまわりに、互いに素な閉球 <InlineMath math="\bar{B}_i" /> を、内部に零点が <InlineMath math="p_i" /> だけであるようにとる。<InlineMath math="\displaystyle W = D \setminus \bigcup_i B_i" /> は、コンパクトな <InlineMath math="n" /> 次元多様体で、<InlineMath math="v / |v|" /> は、<InlineMath math="W" /> 全体で定義される。<InlineMath math="W" /> の境界の向きは、<InlineMath math="\partial D" /> では境界の向き、各 <InlineMath math="\partial B_i" /> では、標準の向きの逆である。Proposition 5.1-2 (2) を、<InlineMath math="M = \partial W" />（連結でなくてもよい）に適用して、次を得る。</p>
                <BlockMath math="\deg\left( \frac{v}{|v|} \Big|_{\partial D} \right) - \sum_i \deg\left( \frac{v}{|v|} \Big|_{\partial B_i} \right) = 0" />
                <p>右辺の各 <InlineMath math="\deg(v / |v|\, |_{\partial B_i})" /> は、<InlineMath math="\mathrm{ind}_{p_i}(v)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">総和公式を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-4 (2次の多項式のベクトル場)">
                <p><InlineMath math="\mathbb{C}" /> 上で、<InlineMath math="v(z) = z^2 - 1" /> は、零点 <InlineMath math="z = \pm 1" /> をもち、各点で <InlineMath math="v' = 2z \ne 0" /> で、行列式 <InlineMath math="|2z|^2 > 0" /> なので、指数は <InlineMath math="+1" /> である（Proposition 5.3-2）。円板 <InlineMath math="D = \{|z| \le 2\}" /> の境界 <InlineMath math="|z| = 2" /> では、<InlineMath math="v / |v|" /> は、<InlineMath math="z^2 / |z|^2" /> に滑らかにホモトピックで、写像度は <InlineMath math="2" /> である。したがって、<InlineMath math="1 + 1 = 2" /> が成り立つ（Theorem 5.3-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、指数の意味を確認します。</p>

            <ContentBox type="remark" title="指数の意味と局所性">
                <p>指数は、零点の近くの局所的なデータだけで決まる整数で、零点の「回転数」を測ります。これは、多様体の大域的な性質（オイラー標数）と、Theorem 5.3-1 のような総和公式を通して結びつきます。なお、Proposition 5.3-3 の証明は概略のみを与えました。指数は、向きに依存せず、非向き付け可能な多様体上でも定義できます。次節では、この指数の総和が、多様体上でオイラー標数に等しいことを示します。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>孤立した零点の指数は、小球面上の <InlineMath math="v / |v|" /> の写像度で、半径によらない。</li>
                    <li>非退化な零点では、指数は <InlineMath math="\mathrm{sgn} \det dv_p" /> に等しい。勾配ベクトル場では、<InlineMath math="(-1)^\lambda" /> である。座標変換で不変なので、多様体上でも定義される。</li>
                    <li>領域内の零点の指数の総和は、境界での <InlineMath math="v / |v|" /> の写像度に等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
