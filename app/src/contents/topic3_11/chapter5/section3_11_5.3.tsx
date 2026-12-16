import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1, Fig5_3_2 } from '../figures/Figures';

export default function SectionGramDeterminant() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §5.2 の体積形式には定数倍の自由度があり、「単位体積」はどれか一つに決まりませんでした。内積があると、正規直交基底が張る立方体の体積を <InlineMath math="1" /> とすることで、体積形式が一つに定まります。この節では、計量から定まる体積形式を構成し、グラム行列式を使って体積を内積だけで表します。これにより、<InlineMath math="\mathbb{R}^3" /> の中の平行四辺形の面積のような、空間の次元より低い次元の体積も計算できるようになります。この節では <InlineMath math="V" /> を <InlineMath math="n" /> 次元実内積空間（2-1 線形代数学II Chapter 8）とし、内積を <InlineMath math="\langle \cdot, \cdot \rangle" /> と書きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計量から定まる体積形式</h2>

            <p className="leading-relaxed">
                正規直交基底どうしの変換行列は直交行列で、その行列式は <InlineMath math="\pm 1" /> です。向きをそろえれば行列式は <InlineMath math="1" /> になるので、正の正規直交基底で値 <InlineMath math="1" /> をとる体積形式が矛盾なく定義できます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (計量体積形式)">
                <p><InlineMath math="V" /> を向き付けられた <InlineMath math="n" /> 次元実内積空間とする。すべての正の正規直交基底 <InlineMath math="(e_1, \ldots, e_n)" /> について</p>
                <BlockMath math="\Omega_g(e_1, \ldots, e_n) = 1" />
                <p>を満たす体積形式 <InlineMath math="\Omega_g" /> がただ一つ存在し、正の正規直交基底 <InlineMath math="(e_i)" /> の双対基底を用いて <InlineMath math="\Omega_g = e^1 \wedge \cdots \wedge e^n" /> と表される。<InlineMath math="\Omega_g" /> を<b>計量体積形式（Riemannian volume form）</b>または<b>標準体積形式</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>グラム・シュミットの直交化で正規直交基底をとり、負の基底なら <InlineMath math="e_1" /> を <InlineMath math="-e_1" /> に替えて、正の正規直交基底 <InlineMath math="(e_i)" /> を得る。<InlineMath math="\Omega = e^1 \wedge \cdots \wedge e^n" /> とおくと、Theorem 4.4-1 より <InlineMath math="\Omega(e_1, \ldots, e_n) = \det(\delta^i_j) = 1" /> である。</p>
                <p className="mt-2">別の正の正規直交基底 <InlineMath math="(f_j)" />、<InlineMath math="\displaystyle f_j = \sum_k P^k{}_j e_k" /> をとると</p>
                <BlockMath math="\delta_{ij} = \langle f_i, f_j \rangle = \sum_k P^k{}_i P^k{}_j = (P^{\mathsf{T}} P)_{ij}" />
                <p>なので <InlineMath math="P" /> は直交行列で、<InlineMath math="(\det P)^2 = \det(P^{\mathsf{T}} P) = 1" /> である。<InlineMath math="(e_i)" /> と <InlineMath math="(f_j)" /> は同じ向きなので <InlineMath math="\det P > 0" />、すなわち <InlineMath math="\det P = 1" /> であり、Proposition 5.2-1 (1) より <InlineMath math="\Omega(f_1, \ldots, f_n) = 1" /> である。よって <InlineMath math="\Omega_g = \Omega" /> は条件を満たす。</p>
                <p className="mt-2">一意性：条件を満たす体積形式 <InlineMath math="\Omega'" /> は <InlineMath math="\Omega' = c\,\Omega" /> と書け（Proposition 5.2-1 (3)）、<InlineMath math="(e_i)" /> で評価して <InlineMath math="c = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                回転した正規直交基底で、値が本当に <InlineMath math="1" /> になることを確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (回転した基底での確認)">
                <p><InlineMath math="\mathbb{R}^2" /> に標準内積と標準的な向きを入れると、<InlineMath math="\Omega_g = e^1 \wedge e^2" /> である。正規直交基底 <InlineMath math="u = (\cos\theta, \sin\theta)" />、<InlineMath math="w = (-\sin\theta, \cos\theta)" /> について</p>
                <BlockMath math="\Omega_g(u, w) = \cos\theta \cdot \cos\theta - \sin\theta \cdot (-\sin\theta) = 1" />
                <p>であり、<InlineMath math="(u, w)" /> は正の正規直交基底である。一方 <InlineMath math="\Omega_g(w, u) = -1" /> なので、順序を入れ替えた <InlineMath math="(w, u)" /> は負の正規直交基底である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>回転した正規直交基底 <InlineMath math="(u,w)" />（<InlineMath math="\theta=30^\circ" /> の場合）。</>}>
                <Fig5_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラム行列とグラム行列式</h2>

            <p className="leading-relaxed">
                ベクトルの組の内積を並べた行列を導入します。この行列は、正規直交基底を使わずに体積を計算する鍵になります。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (グラム行列)">
                <p><InlineMath math="v_1, \ldots, v_k \in V" /> に対し、<InlineMath math="(i, j)" /> 成分が <InlineMath math="\langle v_i, v_j \rangle" /> の <InlineMath math="k" /> 次正方行列</p>
                <BlockMath math="G(v_1, \ldots, v_k) = \bigl(\langle v_i, v_j \rangle\bigr)_{i, j}" />
                <p>を<b>グラム行列（Gram matrix）</b>といい、その行列式 <InlineMath math="\det G(v_1, \ldots, v_k)" /> を<b>グラム行列式</b>または<b>グラミアン（Gramian）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (グラム行列の計算)">
                <p><InlineMath math="\mathbb{R}^3" /> の標準内積で、<InlineMath math="v_1 = (1, 1, 0)" />、<InlineMath math="v_2 = (0, 1, 1)" /> とすると、<InlineMath math="\langle v_1, v_1 \rangle = 2" />、<InlineMath math="\langle v_1, v_2 \rangle = 1" />、<InlineMath math="\langle v_2, v_2 \rangle = 2" /> なので</p>
                <BlockMath math="G(v_1, v_2) = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad \det G = 3" />
                <p>である。グラム行列は常に対称行列である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n" /> 個のベクトルのグラム行列式は、計量体積形式の値の <InlineMath math="2" /> 乗に等しくなります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (グラム行列式と体積形式)">
                <p><InlineMath math="V" /> を向き付けられた <InlineMath math="n" /> 次元実内積空間とする。任意の <InlineMath math="v_1, \ldots, v_n \in V" /> について</p>
                <BlockMath math="\Omega_g(v_1, \ldots, v_n)^2 = \det G(v_1, \ldots, v_n)" />
                <p>が成り立つ。また、任意の正の基底 <InlineMath math="(b_i)" /> とその双対基底 <InlineMath math="(b^i)" /> について、<InlineMath math="g_{ij} = \langle b_i, b_j \rangle" /> とおくと</p>
                <BlockMath math="\Omega_g = \sqrt{\det(g_{ij})}\; b^1 \wedge \cdots \wedge b^n" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の正規直交基底 <InlineMath math="(e_i)" /> をとり、<InlineMath math="v_j" /> の成分を並べた行列を <InlineMath math="A = (a_{ij})" />、<InlineMath math="a_{ij} = \langle e_i, v_j \rangle" /> とする。<InlineMath math="\displaystyle v_j = \sum_i a_{ij} e_i" /> なので</p>
                <BlockMath math="\langle v_i, v_j \rangle = \sum_k a_{ki} a_{kj} = (A^{\mathsf{T}} A)_{ij}" />
                <p>であり、<InlineMath math="G(v_1, \ldots, v_n) = A^{\mathsf{T}} A" /> である。一方 Theorem 5.3-1 と Theorem 4.4-1 より <InlineMath math="\Omega_g(v_1, \ldots, v_n) = \det(e^i(v_j)) = \det A" /> である。Theorem 4.3-1、Theorem 4.3-2 より <InlineMath math="\det G = \det A^{\mathsf{T}} \det A = (\det A)^2" /> となり、前半が従う。</p>
                <p className="mt-2">後半：<InlineMath math="\Lambda^n V^*" /> は <InlineMath math="1" /> 次元なので <InlineMath math="\Omega_g = c\, b^1 \wedge \cdots \wedge b^n" /> と書ける。<InlineMath math="(b_i)" /> で評価すると <InlineMath math="c = \Omega_g(b_1, \ldots, b_n)" /> であり、<InlineMath math="(b_i)" /> は正の基底なので <InlineMath math="c > 0" /> である（Proposition 5.2-2）。前半より <InlineMath math="c^2 = \det(g_{ij})" /> なので <InlineMath math="c = \sqrt{\det(g_{ij})}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                正規直交でない基底で、Theorem 5.3-2 の後半の公式を確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (斜交基底での体積形式)">
                <p><InlineMath math="\mathbb{R}^2" /> の正の基底 <InlineMath math="b_1 = (1, 0)" />、<InlineMath math="b_2 = (1, 1)" /> について、<InlineMath math="g_{11} = 1" />、<InlineMath math="g_{12} = g_{21} = 1" />、<InlineMath math="g_{22} = 2" /> なので</p>
                <BlockMath math="\det(g_{ij}) = 1 \cdot 2 - 1 \cdot 1 = 1" />
                <p>であり、<InlineMath math="\Omega_g = b^1 \wedge b^2" /> となる。実際、双対基底は <InlineMath math="b^1(x, y) = x - y" />、<InlineMath math="b^2(x, y) = y" /> なので <InlineMath math="b^1 \wedge b^2 = (e^1 - e^2) \wedge e^2 = e^1 \wedge e^2" /> であり、<InlineMath math="\Omega_g(b_1, b_2) = \det \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = 1" /> とも一致する。底辺 <InlineMath math="1" />、高さ <InlineMath math="1" /> の平行四辺形の面積が <InlineMath math="1" /> であることに対応する。</p>
            </ContentBox>

            <Figure label="Figure 5.3-2" caption={<>斜交基底 <InlineMath math="b_1=(1,0),\,b_2=(1,1)" /> の張る平行四辺形。</>}>
                <Fig5_3_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="k" /> 次元体積と一次独立性</h2>

            <p className="leading-relaxed">
                グラム行列式は内積だけで定まるので、<InlineMath math="k < n" /> 個のベクトルに対しても意味をもちます。これを使って <InlineMath math="k" /> 次元の体積を定義します。
            </p>

            <ContentBox type="definition" title="Definition 5.3-2 (k 次元体積)">
                <p><InlineMath math="v_1, \ldots, v_k \in V" /> の張る平行体の <b><InlineMath math="k" /> 次元体積（<InlineMath math="k" />-dimensional volume）</b>を</p>
                <BlockMath math="\mathrm{vol}_k(v_1, \ldots, v_k) = \sqrt{\det G(v_1, \ldots, v_k)}" />
                <p>で定める（根号の中が <InlineMath math="0" /> 以上であることは Proposition 5.3-1 で示す）。<InlineMath math="v_1, \ldots, v_k" /> が一次独立なとき、これはそれらが張る部分空間 <InlineMath math="W" /> に内積を制限し、向きを一つ選んだときの <InlineMath math="|\Omega_g^W(v_1, \ldots, v_k)|" /> に等しい（Theorem 5.3-2 を <InlineMath math="W" /> に適用）。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.3-4 (<InlineMath math="\mathbb{R}^3" /> の平行四辺形の面積)</span>}>
                <p><InlineMath math="u = (1, 2, 2)" />、<InlineMath math="v = (2, 0, 1)" /> とすると、<InlineMath math="\langle u, u \rangle = 9" />、<InlineMath math="\langle u, v \rangle = 4" />、<InlineMath math="\langle v, v \rangle = 5" /> なので</p>
                <BlockMath math="\det G(u, v) = 9 \cdot 5 - 4^2 = 29" />
                <p>であり、<InlineMath math="u, v" /> の張る平行四辺形の面積は <InlineMath math="\sqrt{29}" /> である。一方、クロス積は</p>
                <BlockMath math="\begin{aligned} u \times v &= (2 \cdot 1 - 2 \cdot 0,\ 2 \cdot 2 - 1 \cdot 1,\ 1 \cdot 0 - 2 \cdot 2) \\ &= (2, 3, -4) \end{aligned}" />
                <p>で、その長さは <InlineMath math="\sqrt{4 + 9 + 16} = \sqrt{29}" /> であり一致する。<InlineMath math="\det G(u, v) = \|u\|^2 \|v\|^2 - \langle u, v \rangle^2" /> は、<InlineMath math="\|u\|\,\|v\| \sin\theta" /> の <InlineMath math="2" /> 乗である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                グラム行列式は、一次独立性の判定にも使えます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (グラム行列式の符号)">
                <p>任意の <InlineMath math="v_1, \ldots, v_k \in V" /> について</p>
                <BlockMath math="\det G(v_1, \ldots, v_k) \geq 0" />
                <p>が成り立つ。等号が成り立つのは、<InlineMath math="v_1, \ldots, v_k" /> が一次従属のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一次従属な場合：<InlineMath math="\displaystyle \sum_j x_j v_j = 0" /> となる <InlineMath math="x = (x_j) \neq 0" /> がある。<InlineMath math="G" /> の第 <InlineMath math="i" /> 行と <InlineMath math="x" /> の積は</p>
                <BlockMath math="\sum_j \langle v_i, v_j \rangle x_j = \Bigl\langle v_i, \sum_j x_j v_j \Bigr\rangle = 0" />
                <p>なので <InlineMath math="Gx = 0" /> であり、<InlineMath math="G" /> は正則でないから <InlineMath math="\det G = 0" /> である。</p>
                <p className="mt-2">一次独立な場合：<InlineMath math="v_1, \ldots, v_k" /> が張る <InlineMath math="k" /> 次元部分空間 <InlineMath math="W" /> の正規直交基底 <InlineMath math="f_1, \ldots, f_k" /> をとり、<InlineMath math="c_{ij} = \langle f_i, v_j \rangle" /> とおく。Theorem 5.3-2 の証明と同様に <InlineMath math="G = C^{\mathsf{T}} C" /> なので <InlineMath math="\det G = (\det C)^2" /> である。<InlineMath math="C" /> は基底 <InlineMath math="(f_i)" /> から基底 <InlineMath math="(v_j)" /> への変換行列なので正則であり、<InlineMath math="\det C \neq 0" /> である。よって <InlineMath math="\det G > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一次従属なベクトルでは、グラム行列式が実際に <InlineMath math="0" /> になることを確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-5 (一次従属な場合)">
                <p><InlineMath math="v_1 = (1, 1, 0)" />、<InlineMath math="v_2 = (0, 1, 1)" />、<InlineMath math="v_3 = (1, 2, 1)" /> とすると</p>
                <BlockMath math="G(v_1, v_2, v_3) = \begin{pmatrix} 2 & 1 & 3 \\ 1 & 2 & 3 \\ 3 & 3 & 6 \end{pmatrix}" />
                <p>である。第 <InlineMath math="1" /> 行で展開すると</p>
                <BlockMath math="\begin{aligned} \det G &= 2(12 - 9) - 1(6 - 9) + 3(3 - 6) \\ &= 6 + 3 - 9 = 0 \end{aligned}" />
                <p>となる。実際 <InlineMath math="v_3 = v_1 + v_2" /> であり、<InlineMath math="G" /> の第 <InlineMath math="3" /> 行も第 <InlineMath math="1" /> 行と第 <InlineMath math="2" /> 行の和になっている。<InlineMath math="3" /> つのベクトルは平面に含まれるので、張る平行体の <InlineMath math="3" /> 次元体積は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                グラム行列式は、曲がった図形の面積や体積を計算する公式の基礎になっています。
            </p>

            <ContentBox type="remark" title="曲面積と体積要素">
                <p>パラメータ表示された曲面 <InlineMath math="p(u, v)" /> の面積は <InlineMath math="\displaystyle \iint \sqrt{EG - F^2}\, du\, dv" /> で計算されます（ベクトル解析）。ここで <InlineMath math="E = \langle p_u, p_u \rangle" />、<InlineMath math="F = \langle p_u, p_v \rangle" />、<InlineMath math="G = \langle p_v, p_v \rangle" /> であり、<InlineMath math="EG - F^2" /> は接ベクトル <InlineMath math="p_u, p_v" /> のグラム行列式です。つまり、微小な平行四辺形の面積 <InlineMath math="\mathrm{vol}_2(p_u, p_v)" /> を足し合わせています。同様に、リーマン多様体の体積要素 <InlineMath math="\sqrt{\det g}\, dx^1 \wedge \cdots \wedge dx^n" /> は、Theorem 5.3-2 の後半を各点の接空間に適用したものです（微分幾何）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「内積空間の体積」について見てきました。最後に、要点をまとめておきます。次の第6章では「テンソルとしての行列と縮約」を学びます。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>向き付けられた内積空間には、正の正規直交基底で値 <InlineMath math="1" /> をとる計量体積形式 <InlineMath math="\Omega_g = e^1 \wedge \cdots \wedge e^n" /> がただ一つある。</li>
                    <li>グラム行列 <InlineMath math="G = (\langle v_i, v_j \rangle)" /> について <InlineMath math="\Omega_g(v_1, \ldots, v_n)^2 = \det G" /> であり、一般の正の基底では <InlineMath math="\Omega_g = \sqrt{\det(g_{ij})}\, b^1 \wedge \cdots \wedge b^n" />。</li>
                    <li><InlineMath math="k" /> 次元体積は <InlineMath math="\sqrt{\det G(v_1, \ldots, v_k)}" /> で、内積だけから計算できる。</li>
                    <li><InlineMath math="\det G \geq 0" /> であり、等号は一次従属のときに限る。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
