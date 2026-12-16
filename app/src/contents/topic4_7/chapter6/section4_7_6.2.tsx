import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GaussCodazzi() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲面論では、ガウス曲率が、第二基本形式の行列式で表されること（ガウスの方程式）と、第二基本形式が満たす1つの微分方程式（コダッチ＝メインアルディ方程式）を学びました。本節では、これらを、一般の次元と余次元の部分多様体に拡張します。周囲の空間の曲率テンソルを、部分多様体の曲率テンソルと第二基本形式で表す式が、2つの方程式の内容です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス方程式</h2>
            <p className="leading-relaxed">周囲の曲率 <InlineMath math="\bar R" /> の接成分を、ガウスの公式とワインガルテンの公式を使って計算します。以下、<InlineMath math="X,Y,Z,W" /> は <InlineMath math="M" /> の接ベクトル場とし、<InlineMath math="\bar R(X,Y,Z,W) = \bar g(\bar R(X,Y)Z,W)" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ガウス方程式)">
                <p><InlineMath math="M \subset \bar M" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} R(X,Y,Z,W) &= \bar R(X,Y,Z,W) \\ &\quad - \bar g\bigl(\mathrm{II}(X,Z),\mathrm{II}(Y,W)\bigr) \\ &\quad + \bar g\bigl(\mathrm{II}(X,W),\mathrm{II}(Y,Z)\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ガウスの公式より <InlineMath math="\bar\nabla_X\bar\nabla_YZ = \bar\nabla_X\bigl(\nabla_YZ + \mathrm{II}(Y,Z)\bigr)" /> である。この接成分を調べる。<InlineMath math="\bar\nabla_X\nabla_YZ" /> の接成分は <InlineMath math="\nabla_X\nabla_YZ" /> で、<InlineMath math="\bar\nabla_X\mathrm{II}(Y,Z)" /> の接成分は、ワインガルテンの公式より <InlineMath math="-A_{\mathrm{II}(Y,Z)}X" /> である。<InlineMath math="X,Y" /> を入れ替えて引き、<InlineMath math="\bar\nabla_{[X,Y]}Z" /> の接成分 <InlineMath math="\nabla_{[X,Y]}Z" /> を引くと</p>
                <BlockMath math="\begin{aligned} \bigl(\bar R(X,Y)Z\bigr)^T &= R(X,Y)Z \\ &\quad - A_{\mathrm{II}(Y,Z)}X + A_{\mathrm{II}(X,Z)}Y \end{aligned}" />
                <p>である。<InlineMath math="W" /> との内積をとり、Proposition 6.1-2 の <InlineMath math="g(A_\xi X,W) = \bar g(\mathrm{II}(X,W),\xi)" /> を使うと、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">正規直交な <InlineMath math="X,Y" /> で作る平面の断面曲率について、公式を書き直します。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (断面曲率の関係)">
                <p><InlineMath math="X,Y \in T_pM" /> が正規直交ならば、<InlineMath math="M" /> での断面曲率 <InlineMath math="K" /> と、<InlineMath math="\bar M" /> での、同じ平面の断面曲率 <InlineMath math="\bar K" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} K(X,Y) &= \bar K(X,Y) \\ &\quad + \bar g\bigl(\mathrm{II}(X,X),\mathrm{II}(Y,Y)\bigr) - \bigl|\mathrm{II}(X,Y)\bigr|^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-1 で <InlineMath math="Z = Y" />、<InlineMath math="W = X" /> とおくと、<InlineMath math="R(X,Y,Y,X) = \bar R(X,Y,Y,X) - \bar g(\mathrm{II}(X,Y),\mathrm{II}(Y,X)) + \bar g(\mathrm{II}(X,X),\mathrm{II}(Y,Y))" /> で、<InlineMath math="\mathrm{II}" /> は対称なので、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面とクリフォードトーラスを見ます。</p>

            <ContentBox type="example" title="Example 6.2-1 (球面とクリフォードトーラス)">
                <p><InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> では、<InlineMath math="\bar K = 0" />、<InlineMath math="\mathrm{II}(X,Y) = -g(X,Y)p" /> なので、正規直交な <InlineMath math="X,Y" /> に対し <InlineMath math="K = 0 + 1 - 0 = 1" /> である。</p>
                <p>円柱面 <InlineMath math="x^2+y^2 = 1" /> では、主曲率が <InlineMath math="-1,0" /> で（Example 6.1-3）、<InlineMath math="K = (-1)\cdot0 = 0" /> である。クリフォードトーラス <InlineMath math="\{|z_1| = |z_2| = 1/\sqrt2\} \subset S^3" /> は、Example 6.3-3 で計算するように、正規直交な <InlineMath math="X,Y" /> に対し <InlineMath math="\mathrm{II}(X,X) = -\nu" />、<InlineMath math="\mathrm{II}(Y,Y) = \nu" />、<InlineMath math="\mathrm{II}(X,Y) = 0" />（<InlineMath math="\nu" /> は <InlineMath math="S^3" /> の中での単位法ベクトル）で、<InlineMath math="K = 1 + (-1)(1) - 0 = 0" /> で平坦である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コダッチ＝メインアルディ方程式</h2>
            <p className="leading-relaxed">周囲の曲率の法成分は、第二基本形式の共変微分で表されます。まず、第二基本形式の共変微分を定義します。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (第二基本形式の共変微分)">
                <p>第二基本形式の共変微分を、次で定める。ここで <InlineMath math="\nabla" /> は <InlineMath math="TM" /> のレビ＝チビタ接続、<InlineMath math="\nabla^\perp" /> は法接続である。</p>
                <BlockMath math="\begin{aligned} (\nabla_X\mathrm{II})(Y,Z) &= \nabla^\perp_X\bigl(\mathrm{II}(Y,Z)\bigr) - \mathrm{II}(\nabla_XY,Z) \\ &\quad - \mathrm{II}(Y,\nabla_XZ) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (球面では第二基本形式が平行)">
                <p><InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> では <InlineMath math="\mathrm{II}(Y,Z) = -g(Y,Z)p" /> で、<InlineMath math="\nabla^\perp p = 0" /> である。したがって <InlineMath math="(\nabla_X\mathrm{II})(Y,Z) = -\bigl(X\,g(Y,Z) - g(\nabla_XY,Z) - g(Y,\nabla_XZ)\bigr)p = 0" /> で、<InlineMath math="\nabla\mathrm{II} = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">法成分について、同じ計算をします。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (コダッチ＝メインアルディ方程式)">
                <p><InlineMath math="M \subset \bar M" /> について、次が成り立つ。</p>
                <BlockMath math="\bigl(\bar R(X,Y)Z\bigr)^\perp = (\nabla_X\mathrm{II})(Y,Z) - (\nabla_Y\mathrm{II})(X,Z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar\nabla_X\bar\nabla_YZ = \bar\nabla_X(\nabla_YZ + \mathrm{II}(Y,Z))" /> の法成分は、<InlineMath math="\mathrm{II}(X,\nabla_YZ) + \nabla^\perp_X\mathrm{II}(Y,Z)" /> である。<InlineMath math="X,Y" /> を入れ替えて引き、<InlineMath math="\bar\nabla_{[X,Y]}Z" /> の法成分 <InlineMath math="\mathrm{II}([X,Y],Z)" /> を引く。ねじれなしより <InlineMath math="[X,Y] = \nabla_XY - \nabla_YX" /> なので</p>
                <BlockMath math="\begin{aligned} \bigl(\bar R(X,Y)Z\bigr)^\perp &= \nabla^\perp_X\mathrm{II}(Y,Z) - \mathrm{II}(\nabla_XY,Z) \\ &\quad - \mathrm{II}(Y,\nabla_XZ) - \nabla^\perp_Y\mathrm{II}(X,Z) \\ &\quad + \mathrm{II}(\nabla_YX,Z) + \mathrm{II}(X,\nabla_YZ) \end{aligned}" />
                <p>で、これは右辺である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">周囲が定曲率空間のとき、右辺の法成分が消えます。余次元 <InlineMath math="1" /> の場合に、結果を書き直します。</p>

            <ContentBox type="corollary" title="Corollary 6.2-2 (定曲率空間の超曲面)">
                <p>周囲が定曲率空間で、<InlineMath math="M" /> が単位法ベクトル場 <InlineMath math="\nu" /> をもつ超曲面で、<InlineMath math="\mathrm{II}(X,Y) = h(X,Y)\nu" /> とすると、次が成り立つ。</p>
                <BlockMath math="(\nabla_Xh)(Y,Z) = (\nabla_Yh)(X,Z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>周囲の曲率が <InlineMath math="\bar\kappa" /> のとき、<InlineMath math="\bar R(X,Y)Z = \bar\kappa(\bar g(Y,Z)X - \bar g(X,Z)Y)" /> は接ベクトルなので、法成分は <InlineMath math="0" /> である。<InlineMath math="|\nu| = 1" /> より <InlineMath math="\nabla^\perp\nu = 0" /> で、<InlineMath math="(\nabla_X\mathrm{II})(Y,Z) = (\nabla_Xh)(Y,Z)\,\nu" /> である。Theorem 6.2-2 から、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超曲面への応用</h2>
            <p className="leading-relaxed">ユークリッド空間の超曲面の場合に、2つの方程式の応用を示します。まず、すべての点で、形状作用素が恒等写像の関数倍である超曲面を決定します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (全臍的超曲面)">
                <p><InlineMath math="n \ge 2" /> とし、<InlineMath math="M^n \subset \mathbb{R}^{n+1}" /> を連結な超曲面で、すべての点で形状作用素が <InlineMath math="A_\nu = \lambda\,\mathrm{id}" /> （<InlineMath math="\lambda" /> は関数）と書けるとする。このとき <InlineMath math="M" /> は、超平面か、球面の一部である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h(X,Y) = \lambda g(X,Y)" /> で、Corollary 6.2-2 より <InlineMath math="(X\lambda)g(Y,Z) = (Y\lambda)g(X,Z)" /> である。<InlineMath math="n \ge 2" /> なので、<InlineMath math="X \perp Y" />、<InlineMath math="Z = Y" /> と選ぶと <InlineMath math="X\lambda = 0" /> となる。よって <InlineMath math="d\lambda = 0" /> で、<InlineMath math="M" /> は連結なので <InlineMath math="\lambda" /> は定数である。</p>
                <p><InlineMath math="\lambda = 0" /> ならば、<InlineMath math="D_X\nu = -A_\nu X = 0" /> で <InlineMath math="\nu" /> は定ベクトルで、<InlineMath math="\langle x,\nu\rangle" /> の微分は <InlineMath math="\langle X,\nu\rangle = 0" /> なので、<InlineMath math="M" /> は超平面に含まれる。<InlineMath math="\lambda \ne 0" /> ならば、<InlineMath math="c = x + \nu/\lambda" /> の微分は <InlineMath math="X + D_X\nu/\lambda = X - X = 0" /> で、<InlineMath math="c" /> は定ベクトルである。<InlineMath math="|x - c| = |\nu|/|\lambda| = 1/|\lambda|" /> なので、<InlineMath math="M" /> は、中心 <InlineMath math="c" />、半径 <InlineMath math="1/|\lambda|" /> の球面に含まれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、全臍的でない例を見ます。</p>

            <ContentBox type="example" title="Example 6.2-3 (全臍的でない例)">
                <p>円柱面（Example 6.1-3）は、主曲率が <InlineMath math="-1,0" /> で異なるので、全臍的でなく、定理の結論（球面か平面）とも整合する。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、閉じた超曲面は、すべての断面曲率が正になる点をもつことを示します。そのために、原点からの距離の2乗の関数を使います。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (閉超曲面は正曲率の点をもつ)">
                <p><InlineMath math="M^n \subset \mathbb{R}^{n+1}" /> を、コンパクトな超曲面（<InlineMath math="n \ge 2" />）とする。原点から最も遠い点 <InlineMath math="p" />（<InlineMath math="R = |p|" />）で、すべての平面の断面曲率は <InlineMath math="1/R^2" /> 以上である。特に、<InlineMath math="K \le 0" /> のコンパクトな超曲面は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = |x|^2/2" /> を <InlineMath math="M" /> に制限する。<InlineMath math="X,Y" /> を接ベクトル場とすると、<InlineMath math="Yf = \langle x,Y\rangle" /> で、<InlineMath math="X(Yf) - (\nabla_XY)f = \langle X,Y\rangle + \langle x,D_XY - \nabla_XY\rangle" /> なので、次を得る。</p>
                <BlockMath math="\mathrm{Hess}_Mf(X,Y) = g(X,Y) + \langle x,\mathrm{II}(X,Y)\rangle" />
                <p><InlineMath math="f" /> が <InlineMath math="p" /> で最大なので、<InlineMath math="p" /> で <InlineMath math="\mathrm{Hess}_Mf \le 0" /> で、<InlineMath math="\nu(p) = p/R" /> とすると、<InlineMath math="g(X,X) + R\,h(X,X) \le 0" />、すなわち <InlineMath math="h(X,X) \le -|X|^2/R" /> である。よって <InlineMath math="h" /> の固有値はすべて <InlineMath math="-1/R" /> 以下である。Corollary 6.2-1 より（<InlineMath math="\bar K = 0" />）、正規直交な <InlineMath math="X,Y" /> に対し、<InlineMath math="K(X,Y) = h(X,X)h(Y,Y) - h(X,Y)^2" /> は、負定値な2次形式 <InlineMath math="h|_{\mathrm{span}(X,Y)}" /> の行列式で、2つの固有値が <InlineMath math="-1/R" /> 以下なので、<InlineMath math="1/R^2" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、閉曲面とトーラスを見ます。</p>

            <ContentBox type="example" title="Example 6.2-4 (閉曲面とトーラス)">
                <p>Proposition 6.2-1 より、<InlineMath math="\mathbb{R}^3" /> の閉曲面（コンパクトな曲面）は、ガウス曲率が正の点をもつ。特に、ガウス曲率が恒等的に <InlineMath math="0" /> の閉曲面（平坦なトーラス）を、<InlineMath math="\mathbb{R}^3" /> に、滑らかに等長にはめ込むことはできない。一方、<InlineMath math="\mathbb{R}^4" /> には、クリフォードトーラスとして、平坦なトーラスが等長に埋め込まれる。また、<InlineMath math="\mathbb{R}^3" /> の通常のトーラスは、外側で <InlineMath math="K > 0" />、内側で <InlineMath math="K < 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ガウス方程式について、重要な意味を補足します。</p>

            <ContentBox type="remark" title="驚異の定理と基本定理">
                <p>ガウス方程式は、ガウスの驚異の定理の一般化です。<InlineMath math="\mathbb{R}^{n+1}" /> の超曲面では、断面曲率が第二基本形式だけで書けるので、計量だけで決まる量（<InlineMath math="K" />）が、周囲の空間での曲がり方（<InlineMath math="h" />）の組み合わせで表されることを意味します。また、ガウス方程式とコダッチ＝メインアルディ方程式は、逆の方向でも使われます。すなわち、2つの方程式を満たす <InlineMath math="(g,h)" /> が与えられれば、局所的には、それを実現する超曲面が存在し、合同を除いて一意に決まります（部分多様体の基本定理、ボネの定理）。この逆は、本書では証明しません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガウス方程式は、<InlineMath math="R" />、<InlineMath math="\bar R" />、<InlineMath math="\mathrm{II}" /> の関係で、断面曲率の関係式を導く（Theorem 6.2-1、Corollary 6.2-1）。</li>
                    <li>コダッチ＝メインアルディ方程式は、<InlineMath math="\bar R" /> の法成分を、<InlineMath math="\nabla\mathrm{II}" /> で表す（Theorem 6.2-2、Corollary 6.2-2）。</li>
                    <li>全臍的な超曲面は、超平面か球面である（Theorem 6.2-3）。</li>
                    <li>ユークリッド空間のコンパクトな超曲面は、正曲率の点をもつ（Proposition 6.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
