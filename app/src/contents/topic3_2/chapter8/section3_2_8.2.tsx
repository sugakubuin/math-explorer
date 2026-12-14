import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_2_1 } from '../figures/Figures';

export default function MobiusTransformations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                最も基本的な等角写像は、1次式の分数で表される一次分数変換（メビウス変換）です。メビウス変換は、リーマン球面 <InlineMath math="\hat{\mathbb{C}}" /> からそれ自身への全単射であり、円と直線を円と直線に写すという美しい性質をもちます。本節ではこの性質を示し、円板と半平面の間の等角写像を構成します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分子と分母が1次式という単純な形ですが、平行移動、回転、拡大、反転といった基本的な変換がすべてここに含まれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">メビウス変換と円円対応</h2>

            <p>
                まず、メビウス変換を <InlineMath math="\hat{\mathbb{C}}" /> 上の写像として定義します。
            </p>

            <ContentBox type="definition" title="Definition 8.2-1 (メビウス変換)">
                <p><InlineMath math="a, b, c, d \in \mathbb{C}" />、<InlineMath math="ad - bc \neq 0" /> に対し</p>
                <BlockMath math="T(z) = \frac{az + b}{cz + d}" />
                <p className="mt-2">を<b>一次分数変換（linear fractional transformation）</b>または<b>メビウス変換（Möbius transformation）</b>という。<InlineMath math="T" /> を <InlineMath math="\hat{\mathbb{C}}" /> 上の写像として、<InlineMath math="c \neq 0" /> のときは <InlineMath math="T(-d/c) = \infty" />、<InlineMath math="T(\infty) = a/c" /> と定め、<InlineMath math="c = 0" /> のときは <InlineMath math="T(\infty) = \infty" /> と定める。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (メビウス変換の値と逆変換)">
                <p><InlineMath math="T(z) = (z - 1)/(z + 1)" /> は <InlineMath math="ad - bc = 1 \cdot 1 - (-1) \cdot 1 = 2 \neq 0" /> なのでメビウス変換であり、<InlineMath math="T(-1) = \infty" />、<InlineMath math="T(\infty) = 1" />、<InlineMath math="T(0) = -1" />、<InlineMath math="T(1) = 0" /> である。<InlineMath math="w = (z - 1)/(z + 1)" /> を <InlineMath math="z" /> について解くと <InlineMath math="w(z + 1) = z - 1" /> より <InlineMath math="z = (1 + w)/(1 - w)" /> であり、これが逆変換である。逆変換もメビウス変換であることに注意する。</p>

            </ContentBox>

            <p>
                メビウス変換の合成は、係数の行列の積に対応します。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (メビウス変換の合成と分解)">
                <p>(1) 行列 <InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}" />（<InlineMath math="\det A \neq 0" />）に対応するメビウス変換を <InlineMath math="T_A" /> とすると、<InlineMath math="T_A \circ T_B = T_{AB}" /> である。とくに <InlineMath math="T_A" /> は <InlineMath math="\hat{\mathbb{C}}" /> の全単射であり、逆写像は <InlineMath math="T_{A^{-1}}(w) = (dw - b)/(-cw + a)" /> である。</p>
                <p className="mt-2">(2) すべてのメビウス変換は、平行移動 <InlineMath math="z \mapsto z + \beta" />、回転拡大 <InlineMath math="z \mapsto \alpha z" />（<InlineMath math="\alpha \neq 0" />）、反転 <InlineMath math="z \mapsto 1/z" /> の合成として表される。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="B = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix}" /> とし、分母が <InlineMath math="0" /> にならない <InlineMath math="z" /> について計算すると</p>
                <BlockMath math="\begin{aligned} T_A(T_B(z)) &= \frac{a\frac{a'z + b'}{c'z + d'} + b}{c\frac{a'z + b'}{c'z + d'} + d} \\ &= \frac{(aa' + bc')z + (ab' + bd')}{(ca' + dc')z + (cb' + dd')} \\ &= T_{AB}(z) \end{aligned}" />
                <p className="mt-2">である。分母が <InlineMath math="0" /> になる点と <InlineMath math="\infty" /> でも、定義に従って値を調べると一致する（両辺は <InlineMath math="\hat{\mathbb{C}}" /> 上で連続であり、例外的な点は有限個なので、その点への極限をとってもよい）。<InlineMath math="T_A \circ T_{A^{-1}} = T_{A^{-1}} \circ T_A = T_I" /> は恒等写像なので、<InlineMath math="T_A" /> は全単射である。</p>
                <p className="mt-2">(2) <InlineMath math="c = 0" /> なら <InlineMath math="T(z) = (a/d)z + b/d" /> は回転拡大と平行移動の合成である。<InlineMath math="c \neq 0" /> なら</p>
                <BlockMath math="T(z) = \frac{a}{c} - \frac{ad - bc}{c(cz + d)}" />
                <p className="mt-2">と変形でき、<InlineMath math="z \mapsto cz + d \mapsto 1/(cz + d) \mapsto -(ad - bc)/c \cdot 1/(cz + d) \mapsto" />（<InlineMath math="a/c" /> を加える）という合成である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この分解を用いると、メビウス変換の幾何学的な性質を調べるには、反転 <InlineMath math="1/z" /> を調べれば十分です。円と直線をまとめて扱うために、<InlineMath math="\hat{\mathbb{C}}" /> の中の直線は <InlineMath math="\infty" /> を通る円と見なし、円と直線を合わせて<b>一般化された円</b>と呼びます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (円円対応)">
                <p>メビウス変換は、一般化された円を一般化された円に写す。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、一般化された円が、実数 <InlineMath math="A" />、<InlineMath math="C" /> と複素数 <InlineMath math="B" /> で <InlineMath math="|B|^2 > AC" /> を満たすものによって</p>
                <BlockMath math="A|z|^2 + \overline{B}z + B\overline{z} + C = 0" />
                <p className="mt-2">と表される集合（<InlineMath math="A = 0" /> のときは <InlineMath math="\infty" /> を加える）であることを示す。中心 <InlineMath math="z_0" />、半径 <InlineMath math="\rho" /> の円は <InlineMath math="|z - z_0|^2 = \rho^2" />、すなわち <InlineMath math="|z|^2 - \overline{z_0}z - z_0\overline{z} + |z_0|^2 - \rho^2 = 0" /> であり、<InlineMath math="A = 1" />、<InlineMath math="B = -z_0" />、<InlineMath math="C = |z_0|^2 - \rho^2" /> で <InlineMath math="|B|^2 - AC = \rho^2 > 0" /> である。直線は <InlineMath math="\beta \neq 0" />、実数 <InlineMath math="k" /> により <InlineMath math="\mathrm{Re}(\overline{\beta}z) = k" /> と書け、<InlineMath math="A = 0" />、<InlineMath math="B = \beta/2" />、<InlineMath math="C = -k" /> とすればよい。逆に、<InlineMath math="A \neq 0" /> なら式は <InlineMath math="|z + B/A|^2 = (|B|^2 - AC)/A^2" /> となり円を表し、<InlineMath math="A = 0" /> なら <InlineMath math="B \neq 0" /> なので直線を表す。</p>
                <p className="mt-2">Proposition 8.2-1 (2) より、平行移動・回転拡大・反転について示せばよい。前の2つは相似変換なので、円を円に、直線を直線に写す。反転 <InlineMath math="w = 1/z" /> については、<InlineMath math="z = 1/w" /> を代入して <InlineMath math="|w|^2" /> を掛けると</p>
                <BlockMath math="A + \overline{B}\,\overline{w} + Bw + C|w|^2 = 0" />
                <p className="mt-2">となり、これは係数を <InlineMath math="(A', B', C') = (C, \overline{B}, A)" /> とした同じ形の式で、<InlineMath math="|B'|^2 - A'C' = |B|^2 - AC > 0" /> である。<InlineMath math="z = 0" /> がもとの集合に属するのは <InlineMath math="C = 0" /> のときであり、そのとき像は <InlineMath math="A' = 0" /> の直線で <InlineMath math="\infty" /> を含むので、<InlineMath math="0" /> と <InlineMath math="\infty" /> の対応も整合する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                円円対応と具体的な計算を組み合わせると、上半平面を単位円板に写す写像が得られます。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (ケイリー変換)">
                <p><InlineMath math="T(z) = (z - i)/(z + i)" /> を<b>ケイリー変換（Cayley transform）</b>という。<InlineMath math="z \in \mathbb{C}" /> について</p>
                <BlockMath math="\begin{aligned} |z + i|^2 - |z - i|^2 &= (|z|^2 + 2\,\mathrm{Im}\, z + 1) \\ &\quad - (|z|^2 - 2\,\mathrm{Im}\, z + 1) \\ &= 4\,\mathrm{Im}\, z \end{aligned}" />
                <p className="mt-2">なので、<InlineMath math="|T(z)| < 1" /> であることと <InlineMath math="\mathrm{Im}\, z > 0" /> は同値であり、<InlineMath math="|T(z)| = 1" /> であることと <InlineMath math="z" /> が実数であることは同値である。<InlineMath math="T(\infty) = 1" /> である。<InlineMath math="T" /> は <InlineMath math="\hat{\mathbb{C}}" /> の全単射なので、上半平面 <InlineMath math="H" /> を単位円板 <InlineMath math="\mathbb{D}" /> の上へ、<InlineMath math="\mathbb{R} \cup \{\infty\}" /> を単位円周の上へ1対1に写す（<InlineMath math="\mathbb{D}" /> の点の逆像は <InlineMath math="\infty" /> ではなく、上の同値性から <InlineMath math="H" /> に属する）。したがって <InlineMath math="H" /> と <InlineMath math="\mathbb{D}" /> は等角同値である。</p>

            </ContentBox>

            <Figure label="Figure 8.2-1" caption={<>ケイリー変換 <InlineMath math="T(z)=(z-i)/(z+i)" />。上半平面 <InlineMath math="H" /> を単位円板 <InlineMath math="\mathbb{D}" /> へ写し、<InlineMath math="0\mapsto-1" />、<InlineMath math="1\mapsto-i" />、<InlineMath math="-1\mapsto i" />、<InlineMath math="i\mapsto0" /> となる。</>}>
                <Fig8_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでで、メビウス変換が図形をどう写すかがわかりました。実際の問題では、与えられた領域を目的の領域に写す変換を作る必要があります。そのための道具を整えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複比と不動点</h2>

            <p>
                メビウス変換は、3点の行き先を指定すれば一意に決まります。その証明には不動点の個数を用います。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-2 (メビウス変換の不動点)">
                <p>恒等写像でないメビウス変換 <InlineMath math="T" /> の <InlineMath math="\hat{\mathbb{C}}" /> における<b>不動点（fixed point）</b>（<InlineMath math="T(z) = z" /> となる点）は、1個または2個である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T(z) = (az + b)/(cz + d)" /> とする。<InlineMath math="c \neq 0" /> なら <InlineMath math="T(\infty) = a/c \neq \infty" /> なので <InlineMath math="\infty" /> は不動点でない。<InlineMath math="z \in \mathbb{C}" />、<InlineMath math="z \neq -d/c" /> で <InlineMath math="T(z) = z" /> となるのは <InlineMath math="cz^2 + (d - a)z - b = 0" /> のときであり、この2次方程式の根は1個または2個である。<InlineMath math="z = -d/c" /> を代入すると <InlineMath math="(ad - bc)/c \neq 0" /> なので、根はいずれも <InlineMath math="-d/c" /> ではない。<InlineMath math="c = 0" /> なら <InlineMath math="\infty" /> は不動点であり、有限の不動点は <InlineMath math="(d - a)z = b" /> の解である。<InlineMath math="d \neq a" /> なら解は1個で不動点は合わせて2個、<InlineMath math="d = a" /> なら <InlineMath math="T(z) = z + b/d" /> で <InlineMath math="T" /> は恒等写像でないので <InlineMath math="b \neq 0" /> であり、有限の不動点はなく、不動点は <InlineMath math="\infty" /> の1個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                不動点が高々2個であることから、3点での値がメビウス変換を決定します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (3点の決定と複比)">
                <p><InlineMath math="z_1, z_2, z_3" /> を <InlineMath math="\hat{\mathbb{C}}" /> の相異なる3点、<InlineMath math="w_1, w_2, w_3" /> も <InlineMath math="\hat{\mathbb{C}}" /> の相異なる3点とする。<InlineMath math="T(z_k) = w_k" />（<InlineMath math="k = 1, 2, 3" />）を満たすメビウス変換 <InlineMath math="T" /> はただ1つ存在する。<InlineMath math="z_k" /> がすべて有限のとき</p>
                <BlockMath math="(z, z_1, z_2, z_3) = \frac{(z - z_1)(z_2 - z_3)}{(z - z_3)(z_2 - z_1)}" />
                <p className="mt-2">を4点の<b>複比（cross ratio）</b>といい（<InlineMath math="z_k" /> のどれかが <InlineMath math="\infty" /> のときは、それを含む因子を除いて定める）、<InlineMath math="T" /> は <InlineMath math="(T(z), w_1, w_2, w_3) = (z, z_1, z_2, z_3)" /> によって定まる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S(z) = (z, z_1, z_2, z_3)" /> は <InlineMath math="z" /> のメビウス変換であり（<InlineMath math="z_k" /> が有限なら、係数から作る行列式は <InlineMath math="(z_2 - z_3)(z_2 - z_1)(z_1 - z_3) \neq 0" />）、<InlineMath math="S(z_1) = 0" />、<InlineMath math="S(z_2) = 1" />、<InlineMath math="S(z_3) = \infty" /> を満たす。同様に <InlineMath math="S'(w) = (w, w_1, w_2, w_3)" /> とすると、<InlineMath math="T = S'^{-1} \circ S" /> はメビウス変換で <InlineMath math="T(z_k) = w_k" /> を満たし、<InlineMath math="S'(T(z)) = S(z)" /> である。一意性については、<InlineMath math="T_1" />、<InlineMath math="T_2" /> がともに条件を満たせば、<InlineMath math="T_2^{-1} \circ T_1" /> は3点 <InlineMath math="z_1, z_2, z_3" /> を固定するので、Proposition 8.2-2 より恒等写像であり、<InlineMath math="T_1 = T_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                複比を用いて、指定した3点を写すメビウス変換を求めてみます。
            </p>

            <ContentBox type="example" title="Example 8.2-3 (3点を指定したメビウス変換)">
                <p><InlineMath math="-1, 0, 1" /> をそれぞれ <InlineMath math="-1, -i, 1" /> に写すメビウス変換を求める。<InlineMath math="(z, -1, 0, 1) = (z + 1)(0 - 1)/((z - 1)(0 + 1)) = -(z + 1)/(z - 1)" />、<InlineMath math="(w, -1, -i, 1) = (w + 1)(-i - 1)/((w - 1)(-i + 1)) = -i(w + 1)/(w - 1)" /> である（<InlineMath math="(1 + i)/(1 - i) = i" /> を用いた）。両者を等しいとおいて <InlineMath math="w" /> について解くと</p>
                <BlockMath math="w = \frac{z - i}{1 - iz}" />
                <p className="mt-2">を得る。実際 <InlineMath math="(-1 - i)/(1 + i) = -1" />、<InlineMath math="(0 - i)/1 = -i" />、<InlineMath math="(1 - i)/(1 - i) = 1" /> である。さらに <InlineMath math="|1 - iz|^2 - |z - i|^2 = (1 + |z|^2 + 2\,\mathrm{Im}\, z) - (|z|^2 + 1 - 2\,\mathrm{Im}\, z) = 4\,\mathrm{Im}\, z" /> なので、Example 8.2-2 と同様に、この変換も上半平面を単位円板に写す。実軸上の3点が単位円周上の3点に写るので、実軸の像が単位円周であることは円円対応からもわかる。</p>

            </ContentBox>

            <p>
                単位円板をそれ自身に写すメビウス変換は、とくに重要です。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-3 (単位円板の自己等角写像)">
                <p><InlineMath math="|a| < 1" />、<InlineMath math="\theta \in \mathbb{R}" /> とし</p>
                <BlockMath math="\varphi(z) = e^{i\theta}\frac{z - a}{1 - \overline{a}z}" />
                <p className="mt-2">とおく。<InlineMath math="\varphi" /> は <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への等角写像であり、<InlineMath math="\varphi(a) = 0" /> を満たす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|z| \le 1" /> なら <InlineMath math="|\overline{a}z| < 1" /> なので分母は <InlineMath math="0" /> でない。展開して計算すると</p>
                <BlockMath math="\begin{aligned} |1 - \overline{a}z|^2 - |z - a|^2 &= 1 - 2\,\mathrm{Re}(\overline{a}z) + |a|^2|z|^2 \\ &\quad - |z|^2 + 2\,\mathrm{Re}(\overline{a}z) - |a|^2 \\ &= (1 - |a|^2)(1 - |z|^2) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="|a| < 1" /> なので、<InlineMath math="|z| < 1" /> なら右辺は正であり <InlineMath math="|\varphi(z)| < 1" /> となる。よって <InlineMath math="\varphi" /> は <InlineMath math="\mathbb{D}" /> を <InlineMath math="\mathbb{D}" /> に写す正則関数である。<InlineMath math="w = \varphi(z)" /> を解くと <InlineMath math="z = (e^{-i\theta}w + a)/(1 + \overline{a}e^{-i\theta}w)" /> であり、これは <InlineMath math="u = e^{-i\theta}w" /> について <InlineMath math="(u - (-a))/(1 - \overline{(-a)}u)" /> の形なので、同じ理由で <InlineMath math="\mathbb{D}" /> を <InlineMath math="\mathbb{D}" /> に写す。したがって <InlineMath math="\varphi" /> は <InlineMath math="\mathbb{D}" /> からそれ自身への全単射であり、等角写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題の写像で、単位円板の自己等角写像はすべて尽くされます。
            </p>

            <ContentBox type="remark" title="自己等角写像の決定">
                <p>Proposition 8.2-3 の写像は、<InlineMath math="\mathbb{D}" /> の任意の点 <InlineMath math="a" /> を中心 <InlineMath math="0" /> に移せることを示しています。逆に、<InlineMath math="\mathbb{D}" /> からそれ自身への等角写像はすべてこの形であることが、シュワルツの補題（Theorem 5.3-2）を用いて示されます。これを §8.5 で Theorem 8.5-1 として証明し、リーマンの写像定理の一意性に用います。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>メビウス変換 <InlineMath math="(az + b)/(cz + d)" />（<InlineMath math="ad - bc \neq 0" />）は <InlineMath math="\hat{\mathbb{C}}" /> の全単射であり、合成は行列の積に対応する。</li>
                    <li>メビウス変換は平行移動・回転拡大・反転の合成であり、一般化された円を一般化された円に写す。</li>
                    <li>恒等写像でないメビウス変換の不動点は1個または2個であり、相異なる3点の行き先を指定するとメビウス変換はただ1つに決まる。</li>
                    <li>ケイリー変換 <InlineMath math="(z - i)/(z + i)" /> は上半平面を単位円板に写し、<InlineMath math="e^{i\theta}(z - a)/(1 - \overline{a}z)" /> は単位円板をそれ自身に写す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
