import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function StrongWhitneyEmbeddingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節では、<InlineMath math="n" /> 次元の多様体を <InlineMath math="\mathbb{R}^{2n+1}" /> に埋め込みました。<InlineMath math="2n + 1" /> の「1」は、割線の方向の次元の評価（<InlineMath math="2n < N - 1" />）に由来する、証明の都合による余裕です。実際には、<InlineMath math="\mathbb{R}^{2n}" /> に埋め込めることを、ホイットニーが示しました。本節では、まず、<InlineMath math="\mathbb{R}^{2n}" /> へのはめ込みが、一般の位置にある（二重点が有限個で横断的である）ようにできることを証明します。次に、二重点を取り除く「ホイットニーのトリック」の考え方を説明し、強ホイットニー定理を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の位置にあるはめ込み</h2>

            <p className="leading-relaxed">次元 <InlineMath math="2n" /> の空間への <InlineMath math="n" /> 次元多様体のはめ込みでは、2つの <InlineMath math="n" /> 次元の枝が交わるとき、その交わりの次元は <InlineMath math="n + n - 2n = 0" /> になります。すなわち、一般には孤立した点で交わります。そのような点を、次のように定義します。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (二重点)">
                <p><InlineMath math="f : M \to \mathbb{R}^{2n}" /> を、<InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> からのはめ込みとする。<InlineMath math="x \ne y" /> かつ <InlineMath math="f(x) = f(y)" /> となる点の組 <InlineMath math="(x, y)" /> を、<b>二重点（double point）</b>という。二重点 <InlineMath math="(x, y)" /> が、次を満たすとき、<b>横断的</b>であるという。</p>
                <BlockMath math="df_x(T_xM) + df_y(T_yM) = \mathbb{R}^{2n}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (8の字の二重点)">
                <p>はめ込み <InlineMath math="f : S^1 \to \mathbb{R}^2" />、<InlineMath math="f(t) = (\sin t, \sin t \cos t)" /> を考える。<InlineMath math="f(t) = f(t')" /> とすると、<InlineMath math="\sin t = \sin t'" /> より <InlineMath math="t' = t" /> または <InlineMath math="t' = \pi - t" /> で、後者のとき <InlineMath math="\cos t' = -\cos t" /> なので、第2成分の等式から <InlineMath math="\sin t \cos t = 0" /> が必要である。これを満たす <InlineMath math="t' \ne t" /> は <InlineMath math="(t, t') = (0, \pi), (\pi, 0)" /> のみで、二重点は <InlineMath math="f(0) = f(\pi) = (0, 0)" /> の1つ（順序を除く）である。<InlineMath math="f'(t) = (\cos t, \cos^2 t - \sin^2 t)" /> より、<InlineMath math="f'(0) = (1, 1)" />、<InlineMath math="f'(\pi) = (-1, 1)" /> は一次独立なので、この二重点は横断的である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>8 の字の二重点。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">任意のはめ込みを少し動かして、二重点が有限個で、すべて横断的になるようにできることを示します。証明の鍵は、横断性定理（Theorem 1.4-1）を、<InlineMath math="(x, y)" /> の組に対する写像 <InlineMath math="f(x) - f(y)" /> に適用することです。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (二重点の一般性)">
                <p><InlineMath math="M" /> をコンパクトな <InlineMath math="n" /> 次元多様体（境界なし）、<InlineMath math="f : M \to \mathbb{R}^{2n}" /> をはめ込みとする。任意の <InlineMath math="\eta > 0" /> に対し、はめ込み <InlineMath math="f' : M \to \mathbb{R}^{2n}" /> で、<InlineMath math="|f'(x) - f(x)| < \eta" />（すべての <InlineMath math="x" />）を満たし、二重点が有限個で、すべて横断的であるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>準備：近対角線での単射性。</b> <InlineMath math="M" /> のコンパクトな部分に対応する近傍を、次のように用意する。<InlineMath math="\theta_1, \ldots, \theta_q : M \to \mathbb{R}^{2n}" /> を滑らかな写像とし、<InlineMath math="s \in \mathbb{R}^q" /> に対し <InlineMath math="\displaystyle f_s = f + \sum_j s_j \theta_j" /> とおく。<InlineMath math="f_0 = f" /> がはめ込みなので、Proposition 1.4-1 の証明と同様に次のことがいえる。ある <InlineMath math="\delta_0 > 0" /> と対角線 <InlineMath math="\Delta" /> の開近傍 <InlineMath math="D_2 \subset M \times M" /> があって、<InlineMath math="|s| < \delta_0" /> のとき、<InlineMath math="f_s" /> ははめ込みで、<InlineMath math="(x, y) \in D_2 \setminus \Delta" /> ならば <InlineMath math="f_s(x) \ne f_s(y)" /> である。（実際、そうでないとすると、<InlineMath math="s_k \to 0" /> と、<InlineMath math="x_k \ne y_k" />、<InlineMath math="f_{s_k}(x_k) = f_{s_k}(y_k)" /> で <InlineMath math="(x_k, y_k) \to \Delta" /> となるものがある。部分列で <InlineMath math="x_k, y_k \to z" /> とし、<InlineMath math="G(u, s) = (f_s(u), s)" /> を考えると、<InlineMath math="dG_{(z, 0)}" /> が単射なので、<InlineMath math="G" /> は <InlineMath math="(z, 0)" /> の近傍で単射となり、矛盾する。）</p>
                <p><b>族の選択。</b> <InlineMath math="D_1" /> を、閉包が <InlineMath math="D_2" /> に含まれる <InlineMath math="\Delta" /> の開近傍とし、<InlineMath math="K = (M \times M) \setminus D_1" /> とおく。<InlineMath math="K" /> はコンパクトである。<InlineMath math="(x, y) \in K" /> について、<InlineMath math="x \ne y" /> なので、<InlineMath math="x" /> の近傍で <InlineMath math="1" />、<InlineMath math="y" /> の近傍に台が含まれない切断関数 <InlineMath math="b" /> がある。<InlineMath math="e_l" /> を <InlineMath math="\mathbb{R}^{2n}" /> の標準基底とすると、<InlineMath math="\theta = b e_l" /> について、<InlineMath math="\theta(x) - \theta(y) = e_l" /> である。これを <InlineMath math="l = 1, \ldots, 2n" /> でとると、<InlineMath math="(x, y)" /> の近傍で、<InlineMath math="\theta_l(x) - \theta_l(y)" /> が <InlineMath math="\mathbb{R}^{2n}" /> を張る。<InlineMath math="K" /> のコンパクト性より、有限個の <InlineMath math="\theta_1, \ldots, \theta_q" /> で、すべての <InlineMath math="(x, y) \in K" /> について、<InlineMath math="\theta_j(x) - \theta_j(y)" />（<InlineMath math="j = 1, \ldots, q" />）が <InlineMath math="\mathbb{R}^{2n}" /> を張るものがとれる。</p>
                <p><b>横断性定理の適用。</b> <InlineMath math="\Omega = (M \times M) \setminus \overline{D_1}" /> は <InlineMath math="K" /> に含まれる開集合で、<InlineMath math="B" /> を <InlineMath math="\mathbb{R}^q" /> の、原点中心の半径 <InlineMath math="\delta_0" /> 以下の開球とする。<InlineMath math="H(x, y, s) = f_s(x) - f_s(y)" /> を、<InlineMath math="\Omega \times B \to \mathbb{R}^{2n}" /> とみる。<InlineMath math="\partial H / \partial s_j = \theta_j(x) - \theta_j(y)" /> が <InlineMath math="\mathbb{R}^{2n}" /> を張るので、<InlineMath math="H" /> は沈め込みで、<InlineMath math="W = \{0\}" /> に横断的である。Theorem 1.4-1 より、ほとんどすべての <InlineMath math="s \in B" /> について、<InlineMath math="H_s = f_s(x) - f_s(y)" /> の <InlineMath math="0" /> は正則値である。<InlineMath math="s" /> を、<InlineMath math="|s|" /> が十分小さく（<InlineMath math="|\theta| \cdot |s| < \eta" />）、この性質をもつものにとる。</p>
                <p><InlineMath math="0" /> が <InlineMath math="H_s" /> の正則値であるとは、<InlineMath math="H_s(x, y) = 0" /> となる <InlineMath math="(x, y) \in \Omega" /> で、<InlineMath math="d(f_s)_x(T_xM) + d(f_s)_y(T_yM) = \mathbb{R}^{2n}" /> となることである。すなわち、<InlineMath math="\Omega" /> 内の二重点はすべて横断的で、孤立している。また、<InlineMath math="D_2 \setminus \Delta" /> には二重点がないので、二重点はすべてコンパクト集合 <InlineMath math="(M \times M) \setminus D_2" /> に含まれる。コンパクト集合内の、離散的な閉集合は有限集合なので、二重点は有限個である。<InlineMath math="f' = f_s" /> は、はめ込みで、<InlineMath math="|f' - f| < \eta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホイットニーのトリック</h2>

            <p className="leading-relaxed">横断的な二重点が有限個あるはめ込みから、埋め込みを作るには、二重点を1つずつ（あるいは対にして）消す必要があります。ホイットニーのトリックは、高次元の多様体で、符号が反対の2つの二重点を、小さな変形で同時に消す方法です。二重点の符号は、<InlineMath math="M" /> に向きがあるとき、次で定義されます。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (二重点の符号)">
                <p><InlineMath math="M" /> を向き付けられた <InlineMath math="n" /> 次元多様体、<InlineMath math="f : M \to \mathbb{R}^{2n}" /> をはめ込みとし、<InlineMath math="(x, y)" /> を横断的な二重点とする。<InlineMath math="T_xM" /> と <InlineMath math="T_yM" /> の正の基底を、それぞれ <InlineMath math="df_x, df_y" /> で <InlineMath math="\mathbb{R}^{2n}" /> に移して並べた <InlineMath math="2n" /> 個のベクトルが、<InlineMath math="\mathbb{R}^{2n}" /> の標準的な向きの基底になるとき <InlineMath math="+1" />、そうでないとき <InlineMath math="-1" /> を、二重点 <InlineMath math="(x, y)" /> の<b>符号（sign）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (符号の例)">
                <p><InlineMath math="n = 1" /> で、Example 2.2-1 の8の字を考える。<InlineMath math="S^1" /> に標準的な向き（<InlineMath math="t" /> の増える向き）を与える。二重点 <InlineMath math="(x, y) = (0, \pi)" /> で、<InlineMath math="df_0(\partial_t) = (1, 1)" />、<InlineMath math="df_\pi(\partial_t) = (-1, 1)" /> を並べた行列式は <InlineMath math="1 \cdot 1 - (-1) \cdot 1 = 2 > 0" /> なので、符号は <InlineMath math="+1" /> である。順序を入れ替えた二重点 <InlineMath math="(\pi, 0)" /> では、並べ方が逆になり、行列式は <InlineMath math="-2" />、符号は <InlineMath math="-1" /> である。<InlineMath math="n" /> が奇数のときは、<InlineMath math="(x, y)" /> と <InlineMath math="(y, x)" /> の符号が異なり、<InlineMath math="n" /> が偶数のときは等しい。この符号は、順序によらず定まる量ではないので、二重点の符号を考える場合は、<InlineMath math="n" /> の偶奇に注意して、符号を定める必要がある。</p>
            </ContentBox>

            <p className="leading-relaxed">ホイットニーのトリックの主張を述べます。証明の概略は、図形的な直観に頼る部分が大きいので、ここでは考え方だけを説明します。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (ホイットニーのトリック)">
                <p><InlineMath math="n \ge 3" /> とし、<InlineMath math="M" /> をコンパクトな連結な <InlineMath math="n" /> 次元多様体（境界なし）、<InlineMath math="f : M \to \mathbb{R}^{2n}" /> を横断的な二重点を有限個もつはめ込みとする。2つの二重点 <InlineMath math="(x_1, y_1)" />、<InlineMath math="(x_2, y_2)" /> が、この順序つきの組としての符号が反対であるとき、<InlineMath math="f" /> を、これらの二重点の近くだけで、小さく変形して、この2つの二重点を消し、ほかの二重点を変えないようにできる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) 2つの二重点を結ぶ、<InlineMath math="M" /> 内の弧 <InlineMath math="\alpha" />（<InlineMath math="x_1" /> から <InlineMath math="x_2" /> へ）と <InlineMath math="\beta" />（<InlineMath math="y_1" /> から <InlineMath math="y_2" /> へ）をとる。<InlineMath math="f(\alpha)" /> と <InlineMath math="f(\beta)" /> は、<InlineMath math="\mathbb{R}^{2n}" /> 内で、同じ端点 <InlineMath math="f(x_1) = f(y_1)" /> と <InlineMath math="f(x_2) = f(y_2)" /> をもち、2つの弧が、1つの閉曲線 <InlineMath math="f(\alpha) \cup f(\beta)" /> をつくる。<InlineMath math="2n \ge 6" /> のとき、この閉曲線は円板 <InlineMath math="D^2" /> を張る（一般の位置で、円板は <InlineMath math="f(M)" /> の他の部分と交わらない。余次元の評価 <InlineMath math="2 + n < 2n" /> による。Proposition 1.3-1 と、横断性定理による）。符号が反対であることは、この円板の「枠」（<InlineMath math="f(\alpha)" /> と <InlineMath math="f(\beta)" /> に沿う接ベクトルの向きの整合）が整合する条件に対応する。このとき、<InlineMath math="f(\alpha)" /> を円板に沿って押し出すと、2つの二重点が、同時に消える。この変形は、円板の近傍に限られるので、ほかの二重点には影響しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 2.2-1 は、符号が反対の二重点の対があることを仮定しています。符号が同じ二重点しか残らない場合は、ホイットニーのカスプとよばれる局所的な変形で、符号が反対の二重点を新たに作り、それを、弧に沿って動かして対にすることで処理します。この議論は、次の定理の証明の概略に含めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強ホイットニー埋め込み定理</h2>

            <p className="leading-relaxed">以上の準備のもとで、強ホイットニー定理を述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (強ホイットニー埋め込み定理)">
                <p><InlineMath math="n \ge 2" /> のとき、任意の <InlineMath math="n" /> 次元の滑らかな多様体（境界なし、ハウスドルフ、第二可算）は、<InlineMath math="\mathbb{R}^{2n}" /> に埋め込める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="M" /> がコンパクトな場合の筋道を述べる。</p>
                <p>(1) Corollary 2.1-1 より、<InlineMath math="M" /> は <InlineMath math="\mathbb{R}^{2n}" /> にはめ込める。</p>
                <p>(2) Proposition 2.2-1 により、はめ込みを少し動かして、二重点が有限個で、すべて横断的であるようにできる。</p>
                <p>(3) <InlineMath math="n \ge 3" /> のとき、符号が反対の二重点の対は、Lemma 2.2-1 により消せる。符号が同じ二重点だけが残る場合は、ホイットニーのカスプによる局所的な変形で、符号が反対の二重点を1つ追加して、それと元の二重点を対にして消す。この操作を繰り返し、すべての二重点を、有限回で消せる。</p>
                <p>(4) <InlineMath math="n = 2" /> では、<InlineMath math="2n = 4" /> が小さく、円板が他の部分と交わる可能性があるので、Lemma 2.2-1 の議論をそのまま使えない。ホイットニーは、円板との交点を、別の局所的な変形で処理して、この場合も埋め込みを得た。</p>
                <p>(5) コンパクトでない場合は、はめ込みを、コンパクトな部分に分けて、これらを順に埋め込みに修正していく（修正が遠くへ及ばないように、固有関数で制御する）。</p>
                <p>以上は概略であり、特に (3)、(4)、(5) の詳細は、<InlineMath math="h" /> 同境定理（§6.5）と同様の高度な幾何学的議論を要する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な例で、<InlineMath math="\mathbb{R}^{2n}" /> への埋め込みが、実際に構成できることを確かめましょう。</p>

            <ContentBox type="example" title="Example 2.2-3 (クラインの壺の埋め込み)">
                <p>クラインの壺 <InlineMath math="K = \mathbb{R}^2 / \sim" />（<InlineMath math="(u, v) \sim (u + 2\pi, -v) \sim (u, v + 2\pi)" />）を、<InlineMath math="R > r > 0" /> として、次の写像 <InlineMath math="F : K \to \mathbb{R}^4" /> で埋め込む。</p>
                <BlockMath math="F(u, v) = \Bigl(\rho \cos u,\ \rho \sin u,\ r \sin v \cos\tfrac{u}{2},\ r \sin v \sin\tfrac{u}{2}\Bigr)" />
                <p>ここで <InlineMath math="\rho = R + r \cos v" /> である。well-defined であること：<InlineMath math="(u, v) \mapsto (u + 2\pi, -v)" /> で、<InlineMath math="\rho, \cos u, \sin u" /> は変わらず、<InlineMath math="\sin v \to -\sin v" />、<InlineMath math="\cos\frac{u}{2} \to -\cos\frac{u}{2}" />、<InlineMath math="\sin\frac{u}{2} \to -\sin\frac{u}{2}" /> なので、第3、第4成分も変わらない。</p>
                <p>単射性：像の第1、第2成分から、<InlineMath math="\rho > 0" /> と <InlineMath math="u" /> の mod <InlineMath math="2\pi" /> が決まり、<InlineMath math="\rho" /> から <InlineMath math="\cos v" /> が決まる。第3、第4成分は、<InlineMath math="r \sin v \,(\cos\frac{u}{2}, \sin\frac{u}{2})" /> で、<InlineMath math="u" /> の mod <InlineMath math="2\pi" /> が決まっていれば、<InlineMath math="(\cos\frac{u}{2}, \sin\frac{u}{2})" /> は符号を除いて決まる。したがって、<InlineMath math="\sin v" /> は、<InlineMath math="u" /> の代表元のとり方に応じた符号を除いて決まる。これは、同値関係 <InlineMath math="\sim" /> による同一視と一致するので、<InlineMath math="F" /> は <InlineMath math="K" /> から単射である。</p>
                <p>はめ込み：<InlineMath math="F_v = \partial F / \partial v" /> と <InlineMath math="F_u = \partial F / \partial u" /> を計算すると、<InlineMath math="F_v \cdot F_u = 0" />（直交する）で、<InlineMath math="|F_u|^2 \ge \rho^2 > 0" />、<InlineMath math="|F_v|^2 \ge r^2 (\sin^2 v + \cos^2 v) = r^2 > 0" /> である。したがって、<InlineMath math="F_u, F_v" /> は一次独立で、<InlineMath math="F" /> ははめ込みである。<InlineMath math="K" /> がコンパクトなので、埋め込みである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (実射影平面の埋め込み)">
                <p>実射影平面 <InlineMath math="\mathbb{R}P^2 = S^2 / \{\pm 1\}" /> の、<InlineMath math="\mathbb{R}^4" /> への埋め込みを、<InlineMath math="F(x, y, z) = (x^2 - y^2,\ xy,\ xz,\ yz)" /> で与える。<InlineMath math="F(-p) = F(p)" /> なので、<InlineMath math="F" /> は <InlineMath math="\mathbb{R}P^2" /> 上の写像を定める。</p>
                <p>単射性：<InlineMath math="F(p) = F(p')" /> とする。<InlineMath math="(x^2 - y^2) + 2i\,xy = (x + iy)^2" /> より、<InlineMath math="(x + iy)^2" /> が等しいので、<InlineMath math="x + iy = \pm (x' + iy')" /> である。<InlineMath math="(x, y) \ne 0" /> のとき、符号を合わせて <InlineMath math="(x', y') = (x, y)" /> とし、<InlineMath math="z (x, y) = z' (x, y)" /> より <InlineMath math="z = z'" /> を得る。したがって <InlineMath math="p' = \pm p" /> である。<InlineMath math="(x, y) = 0" /> のときは <InlineMath math="p = (0, 0, \pm 1)" /> で、<InlineMath math="p' = \pm p" /> である。</p>
                <p>はめ込み：<InlineMath math="p = (x, y, z)" /> での接ベクトル <InlineMath math="(a, b, c)" />（<InlineMath math="ax + by + cz = 0" />）が、<InlineMath math="dF = (2xa - 2yb,\ ya + xb,\ za + xc,\ zb + yc) = 0" /> を満たすとする。<InlineMath math="z \ne 0" /> のとき、<InlineMath math="a = -xc/z" />、<InlineMath math="b = -yc/z" /> となり、接ベクトルの条件から <InlineMath math="c(z^2 - x^2 - y^2) = 0" /> である。さらに、第1、第2成分から <InlineMath math="c\,(x + iy)^2 = 0" /> となる。<InlineMath math="z^2 = x^2 + y^2" /> のとき <InlineMath math="x^2 + y^2 = 1/2 \ne 0" /> なので <InlineMath math="c = 0" /> で、<InlineMath math="a = b = 0" /> である。<InlineMath math="z = 0" /> のときは、<InlineMath math="xc = yc = 0" /> と <InlineMath math="(x, y) \ne 0" /> より <InlineMath math="c = 0" /> で、<InlineMath math="2xa - 2yb = ya + xb = 0" /> の係数行列の行列式 <InlineMath math="2x^2 + 2y^2 \ne 0" /> より <InlineMath math="a = b = 0" /> である。いずれの場合も接ベクトルは <InlineMath math="0" /> なので、<InlineMath math="F" /> ははめ込みで、<InlineMath math="\mathbb{R}P^2" /> がコンパクトなので埋め込みである。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、強ホイットニー定理の次元 <InlineMath math="2n" /> が、どの程度最良であるかを見ておきます。</p>

            <ContentBox type="remark" title="最良の次元とホイットニーの定理の位置づけ">
                <p>強ホイットニー定理の <InlineMath math="2n" /> は、一般には最良です。たとえば、<InlineMath math="n = 2^k" /> のとき、実射影空間 <InlineMath math="\mathbb{R}P^n" /> は、<InlineMath math="\mathbb{R}^{2n - 1}" /> に埋め込めないことが知られています（ホイットニー類を用いて示されます）。一方、個別の多様体では、もっと低い次元に埋め込める場合が多くあります。球面 <InlineMath math="S^n" /> は <InlineMath math="\mathbb{R}^{n+1}" /> に埋め込めます。なお、ホイットニーのトリックは、<InlineMath math="h" /> 同境定理（§6.5）や、4次元多様体の理論で、重要な役割を果たします。4次元では、ホイットニーの円板が、他の部分と交わる問題があり、この困難が、4次元の微分トポロジーの特殊性の源の1つです（§7.3）。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>はめ込み <InlineMath math="M^n \to \mathbb{R}^{2n}" /> は、少し動かして、二重点が有限個で、すべて横断的であるようにできる。証明は、横断性定理を <InlineMath math="f(x) - f(y)" /> に適用する。</li>
                    <li>符号が反対の二重点の対は、ホイットニーのトリックにより、小さな変形で消せる（<InlineMath math="n \ge 3" />）。</li>
                    <li>強ホイットニー定理：<InlineMath math="n \ge 2" /> 次元の多様体は <InlineMath math="\mathbb{R}^{2n}" /> に埋め込める。ホイットニーのトリックに関わる部分の証明は概略にとどまる。</li>
                    <li>クラインの壺と実射影平面は、<InlineMath math="\mathbb{R}^4" /> に埋め込める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
