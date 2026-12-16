import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_3 } from '../figures/Figures';

export default function MobiusTransformations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前章で、リーマン球面の双正則写像はメビウス変換に限ることを示しました。本節では メビウス変換の基本事項を復習しながら、行列群としての構造と、円や直線を保つ性質を整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分子と分母が1次式の分数は、単純に見えますが、球面の対称性を余すところなく表しています。行列を使うと、その合成や逆の計算が機械的にできます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">変換群の構造</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (メビウス変換)">
                <p>行列 <InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" />（<InlineMath math="ad - bc \ne 0" />）に対し、<InlineMath math="\hat{\mathbb{C}}" /> の写像</p>
                <BlockMath math="T_A(z) = \frac{az+b}{cz+d}" />
                <p>を<b>メビウス変換（Möbius transformation）</b>という。1次分数変換ともいう。<InlineMath math="T_A(\infty) = a/c" />、<InlineMath math="T_A(-d/c) = \infty" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (基本の変換)">
                <p>平行移動 <InlineMath math="z + b" />、回転と拡大 <InlineMath math="az" />、反転 <InlineMath math="1/z" /> はメビウス変換である。<InlineMath math="c \ne 0" /> のときは</p>
                <BlockMath math="T_A(z) = \frac{a}{c} - \frac{ad - bc}{c(cz+d)}" />
                <p>と分解でき、基本の変換の合成になる。</p>
            </ContentBox>
            <p className="leading-relaxed">行列の積と変換の合成は対応しています。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (射影線形群との同型)">
                <p>対応 <InlineMath math="A \mapsto T_A" /> は群の準同型で、</p>
                <BlockMath math="T_{AB} = T_A \circ T_B" />
                <p>を満たす。これは同型</p>
                <BlockMath math="\mathrm{PGL}_2(\mathbb{C}) \cong \mathrm{Aut}(\hat{\mathbb{C}})" />
                <p>を与える。ここで <InlineMath math="\mathrm{PGL}_2(\mathbb{C}) = \mathrm{GL}_2(\mathbb{C})/\mathbb{C}^\times I" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[z : 1]" /> に行列を掛ける操作として <InlineMath math="T_A" /> を見ると、合成が行列の積に対応することがわかる。全射性は Corollary 3.3-1 である。<InlineMath math="T_A" /> が恒等写像なら、すべての <InlineMath math="z" /> で <InlineMath math="cz^2 + (d-a)z - b = 0" /> なので <InlineMath math="b = c = 0" />、<InlineMath math="a = d" /> となり、<InlineMath math="A" /> はスカラー行列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">合成の計算が行列の積になることがわかりました。次に、具体的な点の行き先を指定して変換を作る方法を考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">3点の像と複比</h2>
            <p className="leading-relaxed">メビウス変換の自由度は複素3次元です。したがって3点の行き先で決まります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (3点の像による一意性)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> の相異なる3点 <InlineMath math="z_1, z_2, z_3" /> と、相異なる3点 <InlineMath math="w_1, w_2, w_3" /> に対し、<InlineMath math="T(z_k) = w_k" /> となるメビウス変換 <InlineMath math="T" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限の3点の場合、</p>
                <BlockMath math="S(z) = \frac{(z - z_1)(z_2 - z_3)}{(z - z_3)(z_2 - z_1)}" />
                <p>は <InlineMath math="z_1, z_2, z_3" /> を <InlineMath math="0, 1, \infty" /> に写す。<InlineMath math="\infty" /> を含む場合は極限の形をとる。<InlineMath math="w_k" /> についての同様の変換 <InlineMath math="U" /> により <InlineMath math="T = U^{-1} \circ S" /> とすればよい。一意性は、<InlineMath math="0, 1, \infty" /> を固定する変換が <InlineMath math="az + b" /> の形で <InlineMath math="b = 0" />、<InlineMath math="a = 1" /> となることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この <InlineMath math="S(z)" /> には名前があります。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (複比)">
                <p>相異なる3点 <InlineMath math="z_1, z_2, z_3" /> と点 <InlineMath math="z" /> に対し、Theorem 4.2-2 の <InlineMath math="0, 1, \infty" /> への変換の値 <InlineMath math="S(z)" /> を<b>複比（cross ratio）</b>といい、<InlineMath math="(z, z_2; z_1, z_3)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (複比の値)">
                <p><InlineMath math="z_1 = 0" />、<InlineMath math="z_2 = 1" />、<InlineMath math="z_3 = \infty" /> ならば <InlineMath math="(z, 1; 0, \infty) = z" /> である。<InlineMath math="z_1 = 1" />、<InlineMath math="z_2 = i" />、<InlineMath math="z_3 = -1" /> とすると <InlineMath math="S(z) = (z-1)(i+1)/((z+1)(i-1))" /> で、<InlineMath math="S(-i) = -1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義と一意性から、複比はメビウス変換で不変です。すなわち <InlineMath math="T" /> で4点すべてを写しても値は変わりません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">3点で変換が決まるという事実は、図形の性質にも反映されます。3点を通る円は1つに定まるからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">円と直線の保存</h2>
            <p className="leading-relaxed"><InlineMath math="\hat{\mathbb{C}}" /> では、直線は <InlineMath math="\infty" /> を通る円とみなします。</p>

            <ContentBox type="theorem" title="Theorem 4.2-3 (円円対応)">
                <p>メビウス変換は、<InlineMath math="\hat{\mathbb{C}}" /> の円（直線を含む）を円に写す。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>円と直線は、実数 <InlineMath math="A, C" /> と複素数 <InlineMath math="B" />（<InlineMath math="|B|^2 > AC" />）による方程式</p>
                <BlockMath math="A z\overline{z} + Bz + \overline{B}\,\overline{z} + C = 0" />
                <p>で表される。平行移動と回転拡大がこの形を保つことは直接わかる。<InlineMath math="w = 1/z" /> を代入して <InlineMath math="w\overline{w}" /> を掛けると</p>
                <BlockMath math="C w\overline{w} + \overline{B}w + B\overline{w} + A = 0" />
                <p>となり同じ形である。Example 4.2-1 の分解より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>メビウス変換 <InlineMath math="w=1/z" /> による円円対応の例。</>}>
                <Fig4_2_3 />
            </Figure>
            <p className="leading-relaxed">3点を通る円は1つなので、像の円は3点の像から決まります。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (共円条件)">
                <p>相異なる4点が1つの円（直線を含む）の上にあることと、その複比が実数であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z_1, z_2, z_3" /> を <InlineMath math="0, 1, \infty" /> に写す <InlineMath math="S" /> は、3点を通る円を実軸に写す（Theorem 4.2-3）。4点目 <InlineMath math="z" /> がその円上にあることは <InlineMath math="S(z)" /> が実軸上にあることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最後に、特定の領域をそれ自身に写す変換を求めます。これは、次節以降の写像定理で一意性を述べるときに使います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">円板と上半平面の自己同型</h2>
            <p className="leading-relaxed">特定の領域を保つ変換は、応用で頻繁に使います。</p>

            <ContentBox type="theorem" title="Theorem 4.2-4 (上半平面の自己同型)">
                <p>上半平面 <InlineMath math="\mathbb{H}" /> の双正則な自己写像は、実数 <InlineMath math="a, b, c, d" />（<InlineMath math="ad - bc > 0" />）による</p>
                <BlockMath math="T(z) = \frac{az+b}{cz+d}" />
                <p>に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>上の形の <InlineMath math="T" /> では <InlineMath math="\mathrm{Im}\,T(z) = (ad-bc)\,\mathrm{Im}\,z/|cz+d|^2 > 0" /> で、逆写像も同じ形だから <InlineMath math="\mathbb{H}" /> の自己同型である。逆に <InlineMath math="F \in \mathrm{Aut}(\mathbb{H})" /> とする。ケーリー変換 <InlineMath math="C(z) = (z-i)/(z+i)" /> は <InlineMath math="\mathbb{H}" /> を <InlineMath math="\mathbb{D}" /> に写し、<InlineMath math="C \circ F \circ C^{-1}" /> は <InlineMath math="\mathrm{Aut}(\mathbb{D})" /> の元でメビウス変換である（3-2 複素解析I の Theorem 8.5-1）。よって <InlineMath math="F" /> はメビウス変換で、実軸 <InlineMath math="\cup \{\infty\}" /> を保つ。3点とその像が実数または <InlineMath math="\infty" /> なので、Theorem 4.2-2 の式から係数を実数にとれる。<InlineMath math="F(i) \in \mathbb{H}" /> より <InlineMath math="ad - bc > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">行列式を <InlineMath math="1" /> に正規化すると、<InlineMath math="\mathrm{Aut}(\mathbb{H}) \cong \mathrm{PSL}_2(\mathbb{R})" /> となります。固定点の様子で変換を分類できます。</p>

            <ContentBox type="example" title="Example 4.2-3 (固定点による分類)">
                <p><InlineMath math="\mathrm{PSL}_2(\mathbb{R})" /> の恒等でない元は、跡の絶対値で分類される。<InlineMath math="z \mapsto -1/z" /> は跡 <InlineMath math="0" /> で、<InlineMath math="\mathbb{H}" /> 内の固定点 <InlineMath math="i" /> をもつ（楕円型）。<InlineMath math="z \mapsto z + 1" /> は跡の絶対値 <InlineMath math="2" /> で、固定点は <InlineMath math="\infty" /> のみ（放物型）。<InlineMath math="z \mapsto 4z" /> は行列が <InlineMath math="\mathrm{diag}(2, 1/2)" /> で跡 <InlineMath math="5/2" />、固定点は <InlineMath math="0" /> と <InlineMath math="\infty" />（双曲型）。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="数学の各所に現れる群">
                <p>整数係数の <InlineMath math="\mathrm{PSL}_2(\mathbb{Z})" /> はモジュラー群と呼ばれ、格子の形 <InlineMath math="\tau" /> の取り替えを表します。保型形式や数論の中心的な対象です。また <InlineMath math="\mathrm{PSL}_2(\mathbb{C})" /> は、相対性理論のローレンツ群の単位成分と同型で、天球の見え方の変化を記述します。</p>
            </ContentBox>
            <p className="leading-relaxed">この変換の群は、球面の対称性のすべてを与えます。3点の行き先で決まるという性質は、今後の写像の構成で繰り返し使います。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>メビウス変換の群は <InlineMath math="\mathrm{PGL}_2(\mathbb{C})" /> に同型である（Theorem 4.2-1）。</li>
                    <li>3点の像で一意に定まり、複比を保つ（Theorem 4.2-2）。</li>
                    <li>円と直線を円と直線に写す（Theorem 4.2-3）。</li>
                    <li>上半平面の自己同型は実係数のメビウス変換である（Theorem 4.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
