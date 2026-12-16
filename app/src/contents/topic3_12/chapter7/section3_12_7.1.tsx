import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function SphericalGeometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ユークリッドの第 5 公準の否定には、「平行線が複数ある」（双曲幾何）のほかに、「平行線が 1 本もない」という可能性もあります。その代表が、球面上の幾何です。球面上の直線に当たるのは大円で、どの 2 つの大円も必ず交わります。この節では、球面上の距離、球面三角法（余弦定理・正弦定理）、そして三角形の面積に関するジラールの定理を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">大円と球面距離</h2>

            <p className="leading-relaxed">
                単位球面の上で、直線の役割を果たす曲線を定めます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (大円と球面距離)">
                <p>単位球面 <InlineMath math="S^2 = \{x \in \mathbb{R}^3 : |x| = 1\}" /> と、原点を通る平面との交わりを<b>大円（great circle）</b>という。<InlineMath math="S^2" /> 上の 2 点 <InlineMath math="p, q" /> の<b>球面距離</b>を</p>
                <BlockMath math="d(p, q) = \arccos(p \cdot q) \in [0, \pi]" />
                <p>と定める。<InlineMath math="-p" /> を <InlineMath math="p" /> の<b>対蹠点（antipodal point）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (距離の計算)">
                <p><InlineMath math="p = (1, 0, 0)" />、<InlineMath math="q = (0, 1, 0)" /> では <InlineMath math="p \cdot q = 0" /> より <InlineMath math="d = \pi/2" /> である。<InlineMath math="q = (1/2, 1/2, 1/\sqrt{2})" />（<InlineMath math="|q|^2 = 1/4 + 1/4 + 1/2 = 1" />）では <InlineMath math="p \cdot q = 1/2" /> より <InlineMath math="d = \pi/3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                球面では、「直線」である大円について、結合の性質が成り立ちますが、平行線は存在しません。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (大円の結合性)">
                <p>対蹠点でない相異なる 2 点を通る大円は、ただ 1 つ存在する。相異なる 2 つの大円は、互いに対蹠点である 2 点でちょうど交わる。したがって、球面には平行線が存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対蹠点でない相異なる 2 点 <InlineMath math="p, q" /> は一次独立であるから、平面 <InlineMath math="\mathrm{span}(p, q)" /> が一意に定まり、これが大円を定める。相異なる 2 つの大円に対応する平面は、原点を通る直線で交わる。その直線の単位方向ベクトルを <InlineMath math="u" /> とすると、2 つの大円の共通部分は <InlineMath math="\{u, -u\}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面三角形と球面三角法</h2>

            <p className="leading-relaxed">
                球面上の 3 点を、大円の弧で結んだ図形を考えます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (球面三角形)">
                <p><InlineMath math="S^2" /> の一次独立な 3 点 <InlineMath math="A, B, C" /> を、短い大円弧で結んだ図形を<b>球面三角形（spherical triangle）</b>という。辺の長さは <InlineMath math="a = d(B, C)" />、<InlineMath math="b = d(C, A)" />、<InlineMath math="c = d(A, B)" /> で、頂点での角 <InlineMath math="\alpha, \beta, \gamma" /> は、頂点で交わる 2 つの大円の平面がなす二面角（接線のなす角）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (八分球面の三角形)">
                <p><InlineMath math="A = (1, 0, 0)" />、<InlineMath math="B = (0, 1, 0)" />、<InlineMath math="C = (0, 0, 1)" /> では、辺はすべて <InlineMath math="\pi/2" />、角もすべて <InlineMath math="\pi/2" /> である。角の和は <InlineMath math="3\pi/2 > \pi" /> で、ユークリッド幾何と異なる。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>八分球面の三角形 <InlineMath math="ABC" />。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="leading-relaxed">
                球面三角形の辺と角の関係は、球面余弦定理で与えられます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (球面余弦定理)">
                <p>球面三角形 <InlineMath math="ABC" /> について、次が成り立つ。</p>
                <BlockMath math="\cos c = \cos a\cos b + \sin a\sin b\cos\gamma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \cdot C = \cos b" />、<InlineMath math="B \cdot C = \cos a" />、<InlineMath math="A \cdot B = \cos c" /> である。<InlineMath math="C" /> における 2 辺の接ベクトルを</p>
                <BlockMath math="u = A - (A \cdot C)C, \qquad v = B - (B \cdot C)C" />
                <p>とすると、<InlineMath math="|u|^2 = 1 - \cos^2 b = \sin^2 b" />、<InlineMath math="|v|^2 = \sin^2 a" /> で、</p>
                <BlockMath math="u \cdot v = A \cdot B - (A \cdot C)(B \cdot C) = \cos c - \cos a\cos b" />
                <p>である。<InlineMath math="u, v" /> のなす角が <InlineMath math="\gamma" /> であるから、<InlineMath math="u \cdot v = \sin a\sin b\cos\gamma" /> となり、定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理から、球面距離が三角不等式を満たすことが従います。
            </p>

            <ContentBox type="corollary" title="Corollary 7.1-1 (球面距離の三角不等式)">
                <p><InlineMath math="S^2" /> の任意の 3 点 <InlineMath math="A, B, C" /> に対し、次が成り立つ。</p>
                <BlockMath math="d(A, C) \leqq d(A, B) + d(B, C)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = d(B, C)" />、<InlineMath math="b = d(C, A)" />、<InlineMath math="c = d(A, B)" /> とおき、Theorem 7.1-1 の証明と同じ <InlineMath math="u, v" /> を、3 点が一次独立でない場合にも同じ式で定める。Cauchy–Schwarz の不等式から <InlineMath math="u \cdot v \geqq -|u||v|" />、すなわち <InlineMath math="\cos c - \cos a\cos b \geqq -\sin a\sin b" /> で、</p>
                <BlockMath math="\cos c \geqq \cos a\cos b - \sin a\sin b = \cos(a + b)" />
                <p>である。<InlineMath math="a + b \leqq \pi" /> なら、<InlineMath math="\cos" /> が <InlineMath math="[0, \pi]" /> で減少するので <InlineMath math="c \leqq a + b" /> である。<InlineMath math="a + b > \pi" /> なら、<InlineMath math="c \leqq \pi < a + b" /> である。いずれの場合も <InlineMath math="d(A, B) \leqq d(B, C) + d(C, A)" /> が示された。3 点の名前は任意であるから、定理の不等式も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                辺と角の比に関する関係が、球面正弦定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (球面正弦定理)">
                <p>球面三角形 <InlineMath math="ABC" /> について、次が成り立つ。</p>
                <BlockMath math="\frac{\sin\alpha}{\sin a} = \frac{\sin\beta}{\sin b} = \frac{\sin\gamma}{\sin c}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.1-1 から <InlineMath math="\cos\gamma = \dfrac{\cos c - \cos a\cos b}{\sin a\sin b}" /> であるから、<InlineMath math="\sin a\sin b \neq 0" /> に注意して、</p>
                <BlockMath math="\sin^2\gamma = \frac{1 - \cos^2 a - \cos^2 b - \cos^2 c + 2\cos a\cos b\cos c}{\sin^2 a\sin^2 b}" />
                <p>を得る。分子は、行列 <InlineMath math="(A\ B\ C)" /> のグラム行列 <InlineMath math="\begin{pmatrix} 1 & \cos c & \cos b \\ \cos c & 1 & \cos a \\ \cos b & \cos a & 1 \end{pmatrix}" /> の行列式であり、<InlineMath math="(\det(A, B, C))^2" /> に等しいので、<InlineMath math="a, b, c" /> について対称である。したがって <InlineMath math="\dfrac{\sin^2\gamma}{\sin^2 c} = \dfrac{(\det(A, B, C))^2}{\sin^2 a\sin^2 b\sin^2 c}" /> も対称で、<InlineMath math="\dfrac{\sin^2\alpha}{\sin^2 a} = \dfrac{\sin^2\beta}{\sin^2 b} = \dfrac{\sin^2\gamma}{\sin^2 c}" /> となる。辺と角は <InlineMath math="(0, \pi)" /> にあり、正弦は正であるから、平方根をとって定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 7.1-1 の球面余弦定理を、八分球面の三角形と、辺が小さい場合で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (余弦定理の確認)">
                <p>Example 7.1-2 の八分球面の三角形では、<InlineMath math="\cos(\pi/2) = 0" /> と <InlineMath math="0 \cdot 0 + 1 \cdot 1 \cdot \cos(\pi/2) = 0" /> が一致する。また、辺が小さいとき、<InlineMath math="\cos x \approx 1 - x^2/2" />、<InlineMath math="\sin x \approx x" /> を用いると、Theorem 7.1-1 から <InlineMath math="c^2 \approx a^2 + b^2 - 2ab\cos\gamma" /> が得られ、ユークリッド幾何の余弦定理に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、球面三角形の面積を調べます。双曲幾何の面積公式（Theorem 6.3-2）と符号が逆になっていることが重要です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-3 (ジラールの定理)">
                <p>内角が <InlineMath math="\alpha, \beta, \gamma" /> の球面三角形の面積は、次で与えられる。</p>
                <BlockMath math="\alpha + \beta + \gamma - \pi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 つの大円で囲まれた、角 <InlineMath math="\alpha" /> の領域（月形）の面積は、球面全体の面積 <InlineMath math="4\pi" /> の <InlineMath math="\alpha/(2\pi)" /> 倍、すなわち <InlineMath math="2\alpha" /> である。</p>
                <p>三角形 <InlineMath math="ABC" /> の 3 辺を含む 3 つの大円は、球面を 8 個の三角形に分け、そのうち <InlineMath math="ABC" /> と、その対蹠三角形 <InlineMath math="T'" /> は、面積が等しい。頂点 <InlineMath math="A, B, C" /> を通る 2 つの大円がつくる月形 <InlineMath math="L_A, L_B, L_C" />（<InlineMath math="ABC" /> を含むもの）と、それらの対蹠 <InlineMath math="-L_A, -L_B, -L_C" /> を考える。各月形は 8 個の三角形のうちちょうど 2 個を含む。<InlineMath math="ABC" /> は <InlineMath math="L_A, L_B, L_C" /> のすべてに含まれ、<InlineMath math="T'" /> は <InlineMath math="-L_A, -L_B, -L_C" /> のすべてに含まれ、残りの 6 個は、6 個の月形のうち、それぞれちょうど 1 つに含まれる。これを面積で表すと、</p>
                <BlockMath math="2(2\alpha + 2\beta + 2\gamma) = 4\pi + 2S + 2S" />
                <p>である（<InlineMath math="S" /> は <InlineMath math="ABC" /> の面積）。したがって <InlineMath math="S = \alpha + \beta + \gamma - \pi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-4 (八分球面の面積)">
                <p>Example 7.1-2 の三角形は、<InlineMath math="3 \cdot \dfrac{\pi}{2} - \pi = \dfrac{\pi}{2}" /> で、これは球面の面積 <InlineMath math="4\pi" /> の <InlineMath math="1/8" /> である。実際、球面は 8 個の合同な八分球面に分かれる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                球面幾何の歴史と位置づけを補足します。
            </p>

            <ContentBox type="remark" title="球面三角法と曲率 +1 の幾何">
                <p>球面三角法は、航海術や天文学で古くから用いられてきました。球面には平行線がなく、三角形の内角の和は <InlineMath math="\pi" /> より大きくなります。これらは、ユークリッド幾何（曲率 <InlineMath math="0" />）や双曲幾何（曲率 <InlineMath math="-1" />）と対比される、曲率 <InlineMath math="+1" /> の幾何の特徴です（§7.4）。ただし、球面は第 1 章の順序の公理や、2 点を通る直線がただ 1 つであることを満たさない点（対蹠点）で、ヒルベルトの公理系を満たしません。この点を修正したものが、次節の楕円幾何です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>球面の直線は大円で、相異なる 2 つの大円は必ず交わる（Proposition 7.1-1）。</li>
                    <li><InlineMath math="\cos c = \cos a\cos b + \sin a\sin b\cos\gamma" />（Theorem 7.1-1）。</li>
                    <li>球面距離は三角不等式を満たす（Corollary 7.1-1）。</li>
                    <li><InlineMath math="\dfrac{\sin\alpha}{\sin a} = \dfrac{\sin\beta}{\sin b} = \dfrac{\sin\gamma}{\sin c}" />（Theorem 7.1-2）。</li>
                    <li>球面三角形の面積は <InlineMath math="\alpha + \beta + \gamma - \pi" />（Theorem 7.1-3：ジラール）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
