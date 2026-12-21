import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuantumErrorCorrection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">量子コンピュータの記憶は、量子ビットという、複素数の重ね合わせで表される状態で、ごくわずかな雑音でも壊れやすいものです。古典の符号のように、データを複製して多数決をとる方法は、量子の状態では使えません（量子状態は、複製できないことが知られています）。それでも、量子の誤りを訂正する符号が存在することが、1995 年のショアの発見で分かりました。</p>

            <p className="leading-relaxed">この節では、量子ビットとパウリ行列の基本的な性質を整理し、連続的な誤りが、パウリ誤りの重ね合わせに離散化できることを示します。次に、最も簡単な 3 量子ビット符号から出発して、一般のスタビライザー符号の仕組みと、誤りが訂正できる条件を述べます。必要な線形代数の知識は、ベクトル空間と行列のテンソル積までで、量子力学の知識は仮定しません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量子ビットと誤りの離散化</h2>

            <p className="leading-relaxed">量子ビットは、古典のビット 0, 1 に対応する 2 つの基底状態 <InlineMath math="|0\rangle" />、<InlineMath math="|1\rangle" /> の、複素係数の 1 次結合です。誤りは、この状態を変える 2 × 2 のユニタリ行列として表されます。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (量子ビットとパウリ行列)">
                <p><b>量子ビット</b>の状態は、<InlineMath math="\mathbb{C}^2" /> のベクトルで、次の形をもつ。</p>
                <BlockMath math="|\psi\rangle = a|0\rangle + b|1\rangle, \qquad |a|^2 + |b|^2 = 1" />
                <p>ここで、<InlineMath math="|0\rangle = (1, 0)^{\top}" />、<InlineMath math="|1\rangle = (0, 1)^{\top}" /> である。<b>パウリ行列</b>を、次のように定める。</p>
                <BlockMath math="X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad Y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}" />
                <p><InlineMath math="n" /> 量子ビットの状態空間は、テンソル積 <InlineMath math="(\mathbb{C}^2)^{\otimes n}" /> で、基底は <InlineMath math="|x_1 x_2 \cdots x_n\rangle" />（<InlineMath math="x_i \in \{0, 1\}" />）である。<InlineMath math="X_j" /> のように、添字 <InlineMath math="j" /> は、<InlineMath math="j" /> 番目の量子ビットだけに作用する演算を表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (パウリ行列の計算)">
                <p><InlineMath math="X|0\rangle = |1\rangle" /> で、<InlineMath math="X" /> は、ビット反転を表す。<InlineMath math="|\pm\rangle = (|0\rangle \pm |1\rangle)/\sqrt{2}" /> とおくと、<InlineMath math="Z|+\rangle = (|0\rangle - |1\rangle)/\sqrt{2} = |-\rangle" /> で、<InlineMath math="Z" /> は、位相の反転を表す。</p>
                <p className="mt-2">行列の積を計算すると、次のとおりで、<InlineMath math="XZ = -ZX" /> である（<InlineMath math="X" /> と <InlineMath math="Z" /> は反可換）。</p>
                <BlockMath math="XZ = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad ZX = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}" />
                <p>また、<InlineMath math="Y = iXZ" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">1 つの量子ビットに起こりうる誤りは、無限に多い行列ですが、実は、4 つのパウリ行列の 1 次結合で、すべて書けます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (パウリ基底)">
                <p>任意の <InlineMath math="2 \times 2" /> 複素行列は、<InlineMath math="I, X, Y, Z" /> の 1 次結合として、一意に書ける。<InlineMath math="n" /> 量子ビットでは、<InlineMath math="I, X, Y, Z" /> の <InlineMath math="n" /> 個のテンソル積 <InlineMath math="4^n" /> 個が、<InlineMath math="2^n \times 2^n" /> 行列の空間の基底をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 次結合 <InlineMath math="\alpha I + \beta X + \gamma Y + \delta Z" /> は、次の行列になる。</p>
                <BlockMath math="\begin{pmatrix} \alpha + \delta & \beta - i\gamma \\ \beta + i\gamma & \alpha - \delta \end{pmatrix}" />
                <p>これが 0 なら、対角成分から <InlineMath math="\alpha = \delta = 0" />、非対角成分から <InlineMath math="\beta = \gamma = 0" /> で、4 個は 1 次独立である。<InlineMath math="2 \times 2" /> 行列の空間の次元は 4 なので、基底をなす。<InlineMath math="n" /> 量子ビットでは、基底のテンソル積が、<InlineMath math="4^n = (2^n)^2" /> 個の 1 次独立な行列を与え、次元に一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-2 (位相のずれ)">
                <p>位相が角度 <InlineMath math="\theta" /> だけずれる誤り <InlineMath math="\mathrm{diag}(1, e^{i\theta})" /> を、パウリ行列で書くと、次のとおりである。</p>
                <BlockMath math="\mathrm{diag}(1, e^{i\theta}) = \frac{1 + e^{i\theta}}{2}\, I + \frac{1 - e^{i\theta}}{2}\, Z" />
                <p>連続的な量 <InlineMath math="\theta" /> による誤りが、<InlineMath math="I" /> と <InlineMath math="Z" /> の重ね合わせで書ける。シンドロームを測定すると、状態は <InlineMath math="I" /> か <InlineMath math="Z" /> のどちらかの誤りに「確定」するので、連続的な誤りが、離散的なパウリ誤りの訂正に帰着する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3 量子ビット符号とスタビライザー符号</h2>

            <p className="leading-relaxed">最も簡単な量子符号は、古典の繰り返し符号に対応する、3 量子ビット符号です。1 つの量子ビットの情報を、3 つの量子ビットの、相関した状態として保存します。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (3 量子ビットのビット反転符号)">
                <p>論理状態を <InlineMath math="|0_L\rangle = |000\rangle" />、<InlineMath math="|1_L\rangle = |111\rangle" /> と定める。量子ビットの状態 <InlineMath math="a|0\rangle + b|1\rangle" /> は、<InlineMath math="a|000\rangle + b|111\rangle" /> と符号化される。</p>
                <p className="mt-2">誤りの検出には、観測量 <InlineMath math="Z_1 Z_2" /> と <InlineMath math="Z_2 Z_3" /> の値（<InlineMath math="\pm 1" />）を測る（<b>シンドローム測定</b>）。測定しても、符号化された状態 <InlineMath math="a, b" /> は壊れない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (X_2 誤りの訂正)">
                <p>2 番目の量子ビットに <InlineMath math="X_2" /> 誤りが起こると、状態は <InlineMath math="a|010\rangle + b|101\rangle" /> になる。<InlineMath math="Z_1 Z_2" /> は、<InlineMath math="|010\rangle" /> で <InlineMath math="(+1)(-1) = -1" />、<InlineMath math="|101\rangle" /> で <InlineMath math="(-1)(+1) = -1" /> なので、値は <InlineMath math="-1" /> である。<InlineMath math="Z_2 Z_3" /> も、同様に、どちらの状態でも <InlineMath math="-1" /> である。</p>
                <p className="mt-2">シンドローム <InlineMath math="(-1, -1)" /> は、<InlineMath math="X_2" /> 誤りに対応し、<InlineMath math="X_2" /> をかければ、元の状態 <InlineMath math="a|000\rangle + b|111\rangle" /> に戻る。同様に、<InlineMath math="X_1" /> 誤りのシンドロームは <InlineMath math="(-1, +1)" />、<InlineMath math="X_3" /> 誤りは <InlineMath math="(+1, -1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">シンドローム測定の観測量は、互いに可換なパウリ行列の積です。このような観測量の群で、符号を定めるのが、スタビライザー符号です。</p>

            <ContentBox type="definition" title="Definition 7.4-3 (スタビライザー符号)">
                <p><InlineMath math="n" /> 量子ビットの<b>パウリ群</b>を、<InlineMath math="\{\pm 1, \pm i\} \times \{I, X, Y, Z\}^{\otimes n}" /> とする。パウリ群の可換な部分群 <InlineMath math="S" /> で、<InlineMath math="-I" /> を含まないものを、<b>スタビライザー群</b>という。<InlineMath math="S" /> の全元に固定される状態の全体を、スタビライザー符号の<b>符号空間</b>という。</p>
                <BlockMath math="V_S = \{\, |\psi\rangle \mid g|\psi\rangle = |\psi\rangle \ (g \in S) \,\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-4 (ビット反転符号のスタビライザー)">
                <p>ビット反転符号では、<InlineMath math="S = \langle Z_1 Z_2,\ Z_2 Z_3 \rangle = \{ I,\ Z_1 Z_2,\ Z_2 Z_3,\ Z_1 Z_3 \}" /> である。<InlineMath math="Z_1 Z_2 |x_1 x_2 x_3\rangle = (-1)^{x_1 + x_2} |x_1 x_2 x_3\rangle" /> なので、<InlineMath math="Z_1 Z_2" /> と <InlineMath math="Z_2 Z_3" /> の両方で固定される基底は、<InlineMath math="x_1 = x_2 = x_3" /> のものだけである。したがって、符号空間は、<InlineMath math="|000\rangle, |111\rangle" /> が張る空間である。</p>
            </ContentBox>

            <p className="leading-relaxed">符号空間の次元は、スタビライザー群の独立な生成元の個数で決まります。古典の線形符号の次元が、<InlineMath math="n - \operatorname{rank} H" /> であったことの、量子版です。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (符号空間の次元)">
                <p><InlineMath math="S" /> が <InlineMath math="r" /> 個の独立な生成元をもつとき、符号空間の次元は <InlineMath math="2^{n-r}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \in S" /> について、<InlineMath math="g^2" /> は <InlineMath math="\pm I" /> である。<InlineMath math="g^2 = -I" /> なら <InlineMath math="-I \in S" /> となり、仮定に反するので、<InlineMath math="g^2 = I" /> で、<InlineMath math="g" /> はエルミート行列（固有値は <InlineMath math="\pm 1" />）である。<InlineMath math="S" /> の位数は、各生成元の位数が 2 なので <InlineMath math="2^r" /> である。</p>
                <p className="mt-2"><InlineMath math="\displaystyle P = |S|^{-1} \sum_{g \in S} g" /> とおく。<InlineMath math="h \in S" /> について <InlineMath math="hP = P" /> で、<InlineMath math="P" /> の像は <InlineMath math="V_S" /> に含まれ、<InlineMath math="V_S" /> の元は <InlineMath math="P" /> で動かない。また、<InlineMath math="P" /> はエルミートで、<InlineMath math="P^2 = P" /> である。したがって、<InlineMath math="P" /> は <InlineMath math="V_S" /> への射影で、<InlineMath math="\dim V_S = \operatorname{tr} P" /> である。</p>
                <p className="mt-2"><InlineMath math="g \ne I" /> の元は、符号 <InlineMath math="\pm 1" /> を除いて、パウリ行列 <InlineMath math="X, Y, Z" /> のいずれかを少なくとも 1 つのテンソル因子にもつので、<InlineMath math="\operatorname{tr} g = 0" /> である。よって <InlineMath math="\operatorname{tr} P = |S|^{-1} \operatorname{tr} I = 2^n / 2^r = 2^{n-r}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-5 (ビット反転符号の次元)">
                <p>ビット反転符号で、<InlineMath math="n = 3" />、<InlineMath math="r = 2" /> なので、符号空間の次元は <InlineMath math="2^{3-2} = 2" /> で、1 量子ビットの情報を保存できる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、どのようなパウリ誤りが訂正できるかを、スタビライザー群との関係で述べます。誤りの組 <InlineMath math="E_a, E_b" /> が、符号語の区別を壊さないための条件です。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (パウリ誤りが訂正できる条件)">
                <p>パウリ誤りの集合 <InlineMath math="\{E_a\}" /> は、すべての組 <InlineMath math="a, b" /> に対して、次の (1) か (2) が成り立つならば、スタビライザー符号で訂正できる。</p>
                <p>(1) <InlineMath math="E_a^{\dagger} E_b \in S" />。</p>
                <p>(2) <InlineMath math="E_a^{\dagger} E_b" /> が、<InlineMath math="S" /> のある元と反可換である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号空間の状態 <InlineMath math="|\psi\rangle, |\varphi\rangle" /> と、<InlineMath math="M = E_a^{\dagger} E_b" /> を考える。(1) の場合、<InlineMath math="M|\varphi\rangle = |\varphi\rangle" /> なので、<InlineMath math="E_b|\varphi\rangle = E_a|\varphi\rangle" /> で、2 つの誤りは、符号空間の状態に、同じ作用をする。どちらとして訂正しても、結果は同じである。</p>
                <p className="mt-2">(2) の場合、<InlineMath math="g \in S" /> を <InlineMath math="gM = -Mg" /> となるようにとる。<InlineMath math="g|\varphi\rangle = |\varphi\rangle" />、<InlineMath math="\langle\psi|g = \langle\psi|" /> なので、<InlineMath math="\langle\psi|M|\varphi\rangle = \langle\psi|gM|\varphi\rangle = -\langle\psi|Mg|\varphi\rangle = -\langle\psi|M|\varphi\rangle" /> で、<InlineMath math="\langle\psi|M|\varphi\rangle = 0" /> である。つまり、<InlineMath math="E_a|\psi\rangle" /> と <InlineMath math="E_b|\varphi\rangle" /> は直交する。直交する状態は、<InlineMath math="g" /> の測定値（シンドローム）が異なる状態として、区別できる。</p>
                <p className="mt-2">したがって、シンドロームを測定すれば、(2) の組は区別され、(1) の組は、同一視してよい。測定のあと、シンドロームに対応する誤りの逆演算をかければ、元の状態に戻る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使って、1 つの量子ビットの任意の誤りを訂正する、9 量子ビットのショアの符号を調べます。</p>

            <ContentBox type="example" title="Example 7.4-6 (ショアの [[9, 1, 3]] 符号)">
                <p>9 量子ビットを 3 個ずつの 3 組に分けて、スタビライザー群の生成元を次の 8 個にとる。</p>
                <BlockMath math="\begin{aligned} &Z_1 Z_2,\ Z_2 Z_3,\ Z_4 Z_5,\ Z_5 Z_6,\ Z_7 Z_8,\ Z_8 Z_9, \\ &X_1 X_2 X_3 X_4 X_5 X_6,\ X_4 X_5 X_6 X_7 X_8 X_9 \end{aligned}" />
                <p>Proposition 7.4-2 により、符号空間の次元は <InlineMath math="2^{9-8} = 2" /> で、1 量子ビットが保存される。</p>
                <p className="mt-2">各組の中で、<InlineMath math="X" /> 誤り <InlineMath math="X_j" /> は、その組の <InlineMath math="Z" /> 型の生成元だけと反可換で、組の中の位置ごとに異なるシンドロームを与える。<InlineMath math="Z" /> 誤り <InlineMath math="Z_j" /> は、<InlineMath math="X" /> 型の生成元と反可換である。<InlineMath math="Z_1, Z_2, Z_3" /> は、生成元 <InlineMath math="X_1 \cdots X_6" /> とだけ反可換で、同じシンドロームを与える。ただし、<InlineMath math="Z_1 Z_2 \in S" /> なので、Theorem 7.4-1 の (1) により、同一視してよい。</p>
                <p className="mt-2">したがって、どの 2 つの 1 量子ビット誤り <InlineMath math="E_a, E_b" /> も、(1) か (2) を満たし、1 量子ビットの任意の誤り（<InlineMath math="Y = iXZ" /> を含め、Proposition 7.4-1 の 1 次結合）が訂正できる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="CSS 符号、閾値定理、トポロジカル符号">
                <p>CSS 符号（Calderbank–Shor–Steane 符号）は、2 つの古典の線形符号 <InlineMath math="C_2^{\perp} \subset C_1" /> から、<InlineMath math="X" /> 型と <InlineMath math="Z" /> 型の生成元を、それぞれ検査行列から作る方法です。ショアの符号は、その特別な場合で、ハミング符号から作られるスティーン（Steane）の <InlineMath math="[[7, 1, 3]]" /> 符号も、その例です。古典の符号の理論が、そのまま量子の符号の構成に使えます。</p>
                <p>閾値（しきいち）定理は、物理的な誤り率が、ある閾値より小さければ、符号を何重にも組み合わせて、任意に小さい誤り率の量子計算ができるという主張です（証明は省きます）。曲面上の格子に符号を載せたトポロジカル符号（曲面符号）は、検査が局所的で、実際の量子コンピュータでの実現が研究されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、量子ビットとパウリ行列から出発して、量子誤りが離散化できること、スタビライザー符号の次元と訂正条件、そしてショアの符号を調べました。これで、この科目の全体を終わります。古典の符号の理論が、現代の通信から量子情報まで、広い範囲に広がっていることを見ました。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パウリ行列 <InlineMath math="I, X, Y, Z" /> は、<InlineMath math="2 \times 2" /> 行列の基底で、任意の誤りがパウリ誤りの重ね合わせで書ける（Proposition 7.4-1）。</li>
                    <li>スタビライザー群 <InlineMath math="S" /> の独立な生成元が <InlineMath math="r" /> 個のとき、符号空間の次元は <InlineMath math="2^{n-r}" /> である（Proposition 7.4-2）。</li>
                    <li>パウリ誤りは、<InlineMath math="E_a^{\dagger} E_b \in S" /> か、<InlineMath math="S" /> の元と反可換ならば訂正できる（Theorem 7.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
