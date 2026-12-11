import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1, Fig2_2_2 } from '../figures/Figures';

export default function IsometryGroupAndSymmetry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                合同変換の合成や逆変換はまた合同変換ですから、合同変換の全体は群をなします。この群の構造を調べると、2 つの図形が合同かどうかという問題や、1 つの図形がどのような対称性をもつかという問題を、群論の言葉で扱えるようになります。この節では、まず合同変換群の構造を線形部分との関係で整理し、次に有界な平面図形の対称性群が巡回群か二面体群に限られることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合同変換群</h2>

            <p className="leading-relaxed">
                Theorem 2.1-1 により、合同変換は <InlineMath math="(A, b)" /> という組で記述され、合成は <InlineMath math="(C, d) \circ (A, b) = (CA, Cb + d)" /> という規則に従います。この群に名前を与えます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (合同変換群)">
                <p><InlineMath math="\mathbb{R}^n" /> の合同変換全体は写像の合成について群をなし、<b>合同変換群（isometry group）</b>といって <InlineMath math="E(n)" /> と書く。向きを保つもの（<InlineMath math="\det A = 1" />）全体のなす部分群を <InlineMath math="E^+(n)" />、平行移動全体のなす部分群を <InlineMath math="T(n) \cong \mathbb{R}^n" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (2 つの鏡映の合成)">
                <p>直線 <InlineMath math="y = 0" /> に関する鏡映 <InlineMath math="S_0 = \mathrm{diag}(1, -1)" /> のあとに、直線 <InlineMath math="y = x" /> に関する鏡映 <InlineMath math="S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> を行うと、合成の行列は</p>
                <BlockMath math="SS_0 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = R_{90°}" />
                <p>で、<InlineMath math="90° = 2 \times 45°" /> の回転になる。2 つの鏡映の軸のなす角の 2 倍の回転が得られる。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>2 つの鏡映の合成。点 <InlineMath math="P=(2,1)" /> は <InlineMath math="(2,-1)" />、<InlineMath math="(-1,2)" /> と移り、合成は <InlineMath math="90^\circ" /> の回転になる。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">
                合同変換にその線形部分（直交行列）を対応させる写像は、群の準同型であり、核が平行移動全体になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (線形部分への準同型)">
                <p>写像 <InlineMath math="\varphi : E(n) \to O(n)" />、<InlineMath math="f(x) = Ax + b \mapsto A" /> は全射準同型で、その核は <InlineMath math="T(n)" /> である。特に <InlineMath math="T(n)" /> は <InlineMath math="E(n)" /> の正規部分群で、<InlineMath math="g(x) = Cx + d" /> と平行移動 <InlineMath math="t_v" /> に対し次が成り立つ。</p>
                <BlockMath math="g \circ t_v \circ g^{-1} = t_{Cv}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = Ax + b" />、<InlineMath math="g(x) = Cx + d" /> に対し <InlineMath math="g(f(x)) = CAx + Cb + d" /> で、線形部分は <InlineMath math="CA" /> である。したがって <InlineMath math="\varphi(g \circ f) = \varphi(g)\varphi(f)" /> で <InlineMath math="\varphi" /> は準同型である。任意の直交行列 <InlineMath math="A" /> は <InlineMath math="x \mapsto Ax" /> の像であり全射。<InlineMath math="\varphi(f) = I" /> となるのは <InlineMath math="f(x) = x + b" />、すなわち平行移動のときであるから、核は <InlineMath math="T(n)" /> である。準同型の核は正規部分群である。</p>
                <p>共役の式は、<InlineMath math="g^{-1}(y) = C^{-1}(y - d)" /> であるから、</p>
                <BlockMath math="g(t_v(g^{-1}(y))) = C(C^{-1}(y - d) + v) + d = y + Cv" />
                <p>となり、<InlineMath math="t_{Cv}(y)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                共役の式から、平行移動のベクトルは、合同変換の線形部分によって回されることがわかります。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (共役による平行移動の回転)">
                <p><InlineMath math="g = R_{90°}" />（<InlineMath math="C = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />、<InlineMath math="d = 0" />）と平行移動 <InlineMath math="t_{(1, 0)}" /> に対し、<InlineMath math="Cv = (0, 1)" /> であるから <InlineMath math="g \circ t_{(1, 0)} \circ g^{-1} = t_{(0, 1)}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">図形の対称性群</h2>

            <p className="leading-relaxed">
                図形を自分自身に重ねる合同変換は、その図形の対称性を表します。対称性の全体は、合同変換群の部分群になります。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (対称性群)">
                <p>図形 <InlineMath math="F \subset \mathbb{R}^n" /> に対し、<InlineMath math="g(F) = F" /> を満たす合同変換 <InlineMath math="g \in E(n)" /> の全体を、<InlineMath math="F" /> の<b>対称性群（symmetry group）</b>といい、<InlineMath math="\mathrm{Sym}(F)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (正方形と長方形の対称性群)">
                <p>頂点 <InlineMath math="(\pm 1, \pm 1)" /> の正方形では、原点まわりの <InlineMath math="0°, 90°, 180°, 270°" /> の 4 つの回転と、軸 <InlineMath math="x = 0, y = 0, y = x, y = -x" /> に関する 4 つの鏡映の計 8 元が対称性群をなす。これは位数 <InlineMath math="8" /> の二面体群 <InlineMath math="D_4" /> である。長方形 <InlineMath math="[-2, 2] \times [-1, 1]" /> では、恒等変換、<InlineMath math="180°" /> 回転、軸 <InlineMath math="x = 0" /> と <InlineMath math="y = 0" /> に関する鏡映の 4 元だけが対称性群をなす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有界な図形の対称性群が有限群であれば、その全元が共通に固定する点が存在します。これは「重心」を取る議論の一般化です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (有限群の共通の固定点)">
                <p><InlineMath math="G" /> を <InlineMath math="E(n)" /> の有限部分群とする。このとき <InlineMath math="G" /> のすべての元で固定される点が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の点 <InlineMath math="p" /> をとり、<InlineMath math="p" /> の <InlineMath math="G" /> による軌道の重心</p>
                <BlockMath math="c = \frac{1}{|G|}\sum_{g \in G} g(p)" />
                <p>を考える。<InlineMath math="h \in G" /> はアフィン写像（Theorem 2.1-1）で、係数の和が <InlineMath math="1" /> の 1 次結合を保つから</p>
                <BlockMath math="h(c) = \frac{1}{|G|}\sum_{g \in G} h(g(p)) = \frac{1}{|G|}\sum_{g' \in G} g'(p) = c" />
                <p>となる。ここで <InlineMath math="g \mapsto hg" /> が <InlineMath math="G" /> の全単射であることを用いた。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理により、平面の有限な対称性は、固定点を原点にとれば直交群 <InlineMath math="O(2)" /> の有限部分群に帰着されます。そのすべてを決定するのが次の定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (平面の有限合同変換群の分類)">
                <p><InlineMath math="E(2)" /> の有限部分群 <InlineMath math="G" /> は、適当な点を原点にとると、位数 <InlineMath math="n" /> の巡回群 <InlineMath math="C_n" /> か、位数 <InlineMath math="2n" /> の二面体群 <InlineMath math="D_n" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-1 の固定点を原点にとると、<InlineMath math="G \subset O(2)" /> である。<InlineMath math="H = G \cap SO(2)" /> を <InlineMath math="G" /> の回転全体とする。</p>
                <p><InlineMath math="H = \{I\}" /> のときは <InlineMath math="n = 1" /> として後で扱う。そうでないとき、<InlineMath math="H" /> の元 <InlineMath math="R_\theta" />（<InlineMath math="0 < \theta < 2\pi" />）のうち最小の角を <InlineMath math="\theta_0" /> とする。<InlineMath math="R_\theta \in H" />（<InlineMath math="0 \le \theta < 2\pi" />）に対し <InlineMath math="\theta = k\theta_0 + r" />（<InlineMath math="k" /> は整数、<InlineMath math="0 \le r < \theta_0" />）と書くと、<InlineMath math="R_r = R_\theta R_{\theta_0}^{-k} \in H" /> で、<InlineMath math="\theta_0" /> の最小性から <InlineMath math="r = 0" /> である。したがって <InlineMath math="H = \langle R_{\theta_0} \rangle" /> は巡回群である。また <InlineMath math="k_0 = \lfloor 2\pi/\theta_0 \rfloor" /> とおくと <InlineMath math="R_{2\pi - k_0\theta_0} = R_{\theta_0}^{-k_0} \in H" /> で <InlineMath math="0 \le 2\pi - k_0\theta_0 < \theta_0" /> であるから <InlineMath math="2\pi = k_0\theta_0" />、すなわち <InlineMath math="\theta_0 = 2\pi/n" />（<InlineMath math="n = k_0" />）で、<InlineMath math="|H| = n" />。</p>
                <p><InlineMath math="G = H" /> ならば <InlineMath math="G = C_n" />。そうでなければ <InlineMath math="G" /> は <InlineMath math="\det = -1" /> の元 <InlineMath math="s" />（原点を通る直線に関する鏡映）をもつ。<InlineMath math="g \mapsto sg" /> は <InlineMath math="H" /> から <InlineMath math="G \setminus H" />（<InlineMath math="\det = -1" /> の元の集合）への全単射であるから <InlineMath math="G = H \cup sH" />、<InlineMath math="|G| = 2n" /> で、<InlineMath math="G" /> は回転 <InlineMath math="R_{2\pi/n}" /> と鏡映 <InlineMath math="s" /> で生成される二面体群 <InlineMath math="D_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                身近な図形で、この分類を確認します。
            </p>

            <ContentBox type="example" title="Example 2.2-4 (正三角形と風車)">
                <p>正三角形の対称性群は、<InlineMath math="0°, 120°, 240°" /> の 3 つの回転と、3 本の頂点と対辺の中点を結ぶ直線に関する 3 つの鏡映の計 6 元で、<InlineMath math="D_3" /> である。3 枚羽の風車（鏡映対称をもたない）は <InlineMath math="120°" /> の回転で自分自身に重なるだけで、対称性群は位数 <InlineMath math="3" /> の巡回群 <InlineMath math="C_3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-2" caption={<>正三角形の対称性群 <InlineMath math="D_3" /> と、3 枚羽の風車の対称性群 <InlineMath math="C_3" />。</>}>
                <Fig2_2_2 />
            </Figure>

            <p className="leading-relaxed">
                二面体群の記号や、有限でない対称性群への発展について補足します。
            </p>

            <ContentBox type="remark" title="二面体群の記号と無限離散群">
                <p>この章では位数 <InlineMath math="2n" /> の二面体群を <InlineMath math="D_n" /> と書きます（本によっては <InlineMath math="D_{2n}" /> と書きます）。図形が有界でなければ対称性群は無限群になりえます。平行移動を含む無限離散群の分類には、帯模様（フリーズ群，7 種類）、壁紙模様（壁紙群，17 種類）、結晶（空間群，230 種類）があります。群論の基礎は群論で学びます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>合同変換全体は群 <InlineMath math="E(n)" /> をなし、線形部分への準同型の核が平行移動群 <InlineMath math="T(n)" /> である（Proposition 2.2-1）。</li>
                    <li>共役 <InlineMath math="g \circ t_v \circ g^{-1} = t_{Cv}" /> が成り立つ。</li>
                    <li>有限な合同変換群は共通の固定点をもつ（Theorem 2.2-1）。</li>
                    <li>平面の有限な対称性群は <InlineMath math="C_n" /> か <InlineMath math="D_n" /> である（Theorem 2.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
