import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_3_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>正方形 <InlineMath math="K = [0, 1]^2" /> から <InlineMath math="K" /> への連続写像 <InlineMath math="f(x, y) = (y^2, x^2)" /> の不動点をすべて求めよ。また、不動点が少なくとも 1 つ存在することを、ブラウワーの不動点定理から導け。（Theorem 1.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le x, y \le 1" /> のとき <InlineMath math="0 \le y^2, x^2 \le 1" /> なので、<InlineMath math="f" /> は <InlineMath math="K" /> を <InlineMath math="K" /> に写す連続写像である。<InlineMath math="K" /> は凸なコンパクト集合で単体と同相なので、ブラウワーの不動点定理から、不動点が存在する。</p>
                        <p>不動点は <InlineMath math="x = y^2" />、<InlineMath math="y = x^2" /> を満たす。第 2 式を第 1 式に代入して、次を得る。</p>
                        <BlockMath math="x = x^4 \quad \Longleftrightarrow \quad x(1 - x^3) = 0" />
                        <p><InlineMath math="x \in [0, 1]" /> なので、<InlineMath math="x = 0" /> または <InlineMath math="x = 1" /> である。対応して <InlineMath math="y = x^2" /> は <InlineMath math="0" /> または <InlineMath math="1" /> になる。したがって、不動点は <InlineMath math="(0, 0)" /> と <InlineMath math="(1, 1)" /> の 2 つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>区間 <InlineMath math="[0, 1]" /> 上の連続関数の空間 <InlineMath math="C[0, 1]" /> に最大値ノルム <InlineMath math="\|u\|" /> を入れる。<InlineMath math="h \in C[0, 1]" /> に対し、<InlineMath math="-w'' = h" />、<InlineMath math="w(0) = w(1) = 0" /> の解を <InlineMath math="Gh" /> と書く。次を認めて、境界値問題 <InlineMath math="-u'' = \cos u" />、<InlineMath math="u(0) = u(1) = 0" /> の解が存在することを、シャウダーの不動点定理から示せ。（Theorem 1.2-1）</p>
                    <BlockMath math="\|Gh\| \le \frac{1}{8}\|h\|, \qquad \|(Gh)'\| \le \|h\|" />
                    <ExerciseSolution>
                        <p><InlineMath math="T u = G(\cos u)" /> とおく。<InlineMath math="T" /> は <InlineMath math="C[0, 1]" /> から <InlineMath math="C[0, 1]" /> への連続写像である。<InlineMath math="K = \{u \in C[0, 1] : \|u\| \le 1/8\}" /> は、閉で有界な凸集合である。</p>
                        <p><InlineMath math="u \in K" /> ならば <InlineMath math="\|\cos u\| \le 1" /> なので、<InlineMath math="\|Tu\| \le 1/8" /> であり、<InlineMath math="T(K) \subset K" /> である。さらに、<InlineMath math="\|(Tu)'\| \le 1" /> なので、<InlineMath math="T(K)" /> の元は一様有界で、<InlineMath math="1" /> 以下のリプシッツ定数をもつ。アスコリ＝アルツェラの定理から、<InlineMath math="T(K)" /> は相対コンパクトである。</p>
                        <p>したがって、<InlineMath math="T" /> は <InlineMath math="K" /> 上のコンパクト写像であり、シャウダーの不動点定理から不動点 <InlineMath math="u = G(\cos u)" /> が存在する。これは、<InlineMath math="-u'' = \cos u" />、<InlineMath math="u(0) = u(1) = 0" /> の解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>方程式 <InlineMath math="x^2 - 3 = 0" /> に、初期値 <InlineMath math="x_0 = 2" /> からニュートン法を適用して、<InlineMath math="x_1, x_2, x_3" /> を小数第 7 位まで求めよ。また、<InlineMath math="e_n = x_n - \sqrt{3}" /> について、<InlineMath math="e_{n+1}/e_n^2" /> の値を <InlineMath math="n = 0, 1, 2" /> で計算せよ。（Theorem 1.3-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_{n+1} = x_n - \dfrac{x_n^2 - 3}{2x_n} = \dfrac{1}{2}\left(x_n + \dfrac{3}{x_n}\right)" /> である。これにより、次を得る。</p>
                        <BlockMath math="\begin{aligned}x_1 &= 1.7500000 \\ x_2 &= 1.7321429 \\ x_3 &= 1.7320508\end{aligned}" />
                        <p>一方で、<InlineMath math="e_{n+1} = \dfrac{e_n^2}{2x_n}" /> が成り立つので、<InlineMath math="e_{n+1}/e_n^2 = 1/(2x_n)" /> である。<InlineMath math="n = 0, 1, 2" /> では、これは順に <InlineMath math="0.2500" />、<InlineMath math="0.2857" />、<InlineMath math="0.2887" /> であり、<InlineMath math="\dfrac{1}{2\sqrt{3}} \approx 0.2887" /> に近づく。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>2 人のプレイヤーがそれぞれ <InlineMath math="A" /> か <InlineMath math="B" /> を選ぶ。利得（プレイヤー 1、プレイヤー 2 の順）は、<InlineMath math="(A, A)" /> で <InlineMath math="(3, 1)" />、<InlineMath math="(B, B)" /> で <InlineMath math="(1, 3)" />、それ以外で <InlineMath math="(0, 0)" /> とする。この混合戦略ナッシュ均衡をすべて求め、完全混合の均衡での各プレイヤーの期待利得を求めよ。（Theorem 1.4-2、Example 1.4-3）</p>
                    <ExerciseSolution>
                        <p>プレイヤー 1 が <InlineMath math="A" /> を確率 <InlineMath math="p" />、プレイヤー 2 が <InlineMath math="A" /> を確率 <InlineMath math="q" /> で選ぶとする。</p>
                        <p>純粋戦略の均衡は、<InlineMath math="(A, A)" /> と <InlineMath math="(B, B)" /> である。これらは、どちらのプレイヤーも一方的に変更すると利得が <InlineMath math="0" /> になるので、均衡になる。<InlineMath math="(A, B)" /> と <InlineMath math="(B, A)" /> は、利得 <InlineMath math="0" /> のプレイヤーが変更すると正の利得を得るので、均衡にならない。</p>
                        <p>完全混合の均衡では、各プレイヤーが 2 つの戦略に対して無差別である。プレイヤー 2 の期待利得は、<InlineMath math="A" /> で <InlineMath math="p" />、<InlineMath math="B" /> で <InlineMath math="3(1 - p)" /> なので、<InlineMath math="p = 3(1 - p)" /> から <InlineMath math="p = \dfrac{3}{4}" /> である。プレイヤー 1 の期待利得は、<InlineMath math="A" /> で <InlineMath math="3q" />、<InlineMath math="B" /> で <InlineMath math="1 - q" /> なので、<InlineMath math="3q = 1 - q" /> から <InlineMath math="q = \dfrac{1}{4}" /> である。</p>
                        <p>このとき、両プレイヤーとも期待利得は <InlineMath math="\dfrac{3}{4}" /> である。ゆえに、均衡は 3 つで、完全混合の均衡は <InlineMath math="(p, q) = \left(\dfrac{3}{4}, \dfrac{1}{4}\right)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>三角形 <InlineMath math="P_0P_1P_2" /> の各辺の中点 <InlineMath math="M_{01}" />、<InlineMath math="M_{12}" />、<InlineMath math="M_{02}" /> をとり、4 つの小三角形に分割する。頂点に <InlineMath math="P_i" /> はラベル <InlineMath math="i" />、中点にはラベル <InlineMath math="M_{01} = 0" />、<InlineMath math="M_{12} = 1" />、<InlineMath math="M_{02} = 2" /> を付ける。これがスペルナー標識であることを確かめ、ラベル <InlineMath math="\{0, 1, 2\}" /> をすべてもつ小三角形の個数を求めよ。（Lemma 1.1-2）</p>
                    <ExerciseSolution>
                        <p>スペルナー標識の条件は、各辺の上の頂点が、その辺の端点のラベルのどちらかをもつことである。辺 <InlineMath math="P_0P_1" /> 上の <InlineMath math="M_{01}" /> のラベル <InlineMath math="0" /> は <InlineMath math="\{0, 1\}" /> に入る。辺 <InlineMath math="P_1P_2" /> 上の <InlineMath math="M_{12}" /> のラベル <InlineMath math="1" /> は <InlineMath math="\{1, 2\}" /> に入る。辺 <InlineMath math="P_0P_2" /> 上の <InlineMath math="M_{02}" /> のラベル <InlineMath math="2" /> は <InlineMath math="\{0, 2\}" /> に入る。よって、スペルナー標識である。</p>
                        <p>4 つの小三角形のラベルは、次のとおりである。</p>
                        <p><InlineMath math="P_0M_{01}M_{02}" />：<InlineMath math="\{0, 0, 2\}" /></p>
                        <p><InlineMath math="P_1M_{01}M_{12}" />：<InlineMath math="\{1, 0, 1\}" /></p>
                        <p><InlineMath math="P_2M_{12}M_{02}" />：<InlineMath math="\{2, 1, 2\}" /></p>
                        <p><InlineMath math="M_{01}M_{12}M_{02}" />：<InlineMath math="\{0, 1, 2\}" /></p>
                        <p>ラベルをすべてもつ小三角形は、中央の 1 個だけである。これは、スペルナーの補題が述べる「奇数個」と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>写像 <InlineMath math="T(u) = 0.2 - 0.3\sin u" /> は、<InlineMath math="\mathbb{R}" /> 上の縮小写像であることを示せ。初期値 <InlineMath math="u_0 = 0" /> から <InlineMath math="u_1, u_2, u_3" /> を小数第 5 位まで求め、不動点 <InlineMath math="u^*" /> との誤差を <InlineMath math="|u_3 - u^*| \le \dfrac{0.3}{0.7}|u_3 - u_2|" /> で評価せよ。（4-1 関数解析 の Theorem 2.5-1）</p>
                    <ExerciseSolution>
                        <p>平均値の定理から、<InlineMath math="|Tu - Tv| = 0.3|\sin u - \sin v| \le 0.3|u - v|" /> である。縮小率は <InlineMath math="0.3 < 1" /> なので、バナッハの不動点定理から、一意な不動点 <InlineMath math="u^*" /> が存在する。</p>
                        <p>反復を計算すると、次のようになる。</p>
                        <BlockMath math="\begin{aligned}u_1 &= 0.20000 \\ u_2 &= 0.2 - 0.3\sin 0.2 = 0.14040 \\ u_3 &= 0.2 - 0.3\sin 0.1404 = 0.15802\end{aligned}" />
                        <p><InlineMath math="|u_3 - u_2| = 0.01762" /> なので、誤差の評価は、<InlineMath math="|u_3 - u^*| \le \dfrac{0.3}{0.7} \times 0.01762 \approx 0.00755" /> である。実際の不動点は <InlineMath math="u^* \approx 0.15399" /> で、真の誤差 <InlineMath math="0.00403" /> は評価の内側にある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>利得行列 <InlineMath math="\begin{pmatrix}2 & -1 \\ -1 & 1\end{pmatrix}" /> の 2 人零和ゲーム（行プレイヤーが利得を最大化）について、行プレイヤーの最適な混合戦略、列プレイヤーの最適な混合戦略とゲームの値を求めよ。（Corollary 1.4-1）</p>
                    <ExerciseSolution>
                        <p>行プレイヤーが第 1 行を確率 <InlineMath math="p" /> で選ぶとする。列プレイヤーが第 1 列を選ぶときの期待利得は <InlineMath math="2p - (1 - p) = 3p - 1" />、第 2 列を選ぶときの期待利得は <InlineMath math="-p + (1 - p) = 1 - 2p" /> である。</p>
                        <p>最適戦略では両者が等しく、<InlineMath math="3p - 1 = 1 - 2p" /> から <InlineMath math="p = \dfrac{2}{5}" /> である。このとき、ゲームの値は <InlineMath math="3 \cdot \dfrac{2}{5} - 1 = \dfrac{1}{5}" /> である。</p>
                        <p>列プレイヤーが第 1 列を確率 <InlineMath math="q" /> で選ぶとき、行プレイヤーの期待利得は、第 1 行で <InlineMath math="2q - (1 - q) = 3q - 1" />、第 2 行で <InlineMath math="-q + (1 - q) = 1 - 2q" /> である。これらが等しくなる <InlineMath math="q = \dfrac{2}{5}" /> が最適で、値は同じ <InlineMath math="\dfrac{1}{5}" /> になる。ミニマックス定理の主張どおり、両者の値が一致している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="A = (a_{ij})" /> を成分がすべて非負の <InlineMath math="n \times n" /> 行列とし、各列に正の成分が少なくとも 1 つあるとする。このとき、<InlineMath math="Ax = \lambda x" /> を満たす <InlineMath math="\lambda > 0" /> と、成分が非負で和が <InlineMath math="1" /> のベクトル <InlineMath math="x" /> が存在することを証明せよ。（Theorem 1.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \Delta = \left\{x \in \mathbb{R}^n : x_i \ge 0, \displaystyle \sum_i x_i = 1\right\}" /> とおく。<InlineMath math="\Delta" /> は <InlineMath math="(n-1)" /> 次元の単体で、凸なコンパクト集合である。</p>
                        <p><InlineMath math="x \in \Delta" /> ならば <InlineMath math="Ax \ne 0" /> である。実際、<InlineMath math="\displaystyle Ax = \displaystyle \sum_j x_j a_{\cdot j}" /> （<InlineMath math="a_{\cdot j}" /> は第 <InlineMath math="j" /> 列）であり、各列は非負で、正の成分をもつ。<InlineMath math="x_j > 0" /> となる <InlineMath math="j" /> が少なくとも 1 つあるので、<InlineMath math="Ax" /> の成分のうち少なくとも 1 つは正である。</p>
                        <p>そこで、<InlineMath math="\displaystyle \|y\|_1 = \displaystyle \sum_i |y_i|" /> として、<InlineMath math="T(x) = \dfrac{Ax}{\|Ax\|_1}" /> と定める。<InlineMath math="Ax \ge 0" /> かつ <InlineMath math="\|Ax\|_1 > 0" /> なので、<InlineMath math="T" /> は <InlineMath math="\Delta" /> から <InlineMath math="\Delta" /> への連続写像である。</p>
                        <p>ブラウワーの不動点定理から、<InlineMath math="T(x) = x" /> となる <InlineMath math="x \in \Delta" /> が存在する。<InlineMath math="\lambda = \|Ax\|_1 > 0" /> とおくと、<InlineMath math="Ax = \lambda x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="T : X \to X" /> を連続なコンパクト写像（有界集合を相対コンパクト集合に写す）とする。ある <InlineMath math="0 \le a < 1" /> と <InlineMath math="b \ge 0" /> があって、すべての <InlineMath math="x \in X" /> に対し <InlineMath math="\|Tx\| \le a\|x\| + b" /> が成り立つとする。このとき、<InlineMath math="T" /> は不動点をもつことを証明せよ。（Theorem 1.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R = \dfrac{b}{1 - a}" /> とおく（<InlineMath math="b = 0" /> ならば <InlineMath math="R = 0" /> で、<InlineMath math="x = 0" /> が不動点である。以下 <InlineMath math="b > 0" /> とする）。閉球 <InlineMath math="B = \{x : \|x\| \le R\}" /> は、空でない閉で有界な凸集合である。</p>
                        <p><InlineMath math="x \in B" /> ならば、<InlineMath math="\|Tx\| \le aR + b = aR + (1 - a)R = R" /> なので、<InlineMath math="T(B) \subset B" /> である。</p>
                        <p><InlineMath math="T" /> は連続で、<InlineMath math="B" /> は有界なので、<InlineMath math="T(B)" /> は相対コンパクトである。したがって、<InlineMath math="T|_B" /> は <InlineMath math="B" /> から <InlineMath math="B" /> へのコンパクト写像であり、シャウダーの不動点定理から <InlineMath math="B" /> に不動点が存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="G : X \to X" /> を縮小率 <InlineMath math="k < 1" /> の縮小写像（<InlineMath math="\|Gx - Gy\| \le k\|x - y\|" />）とし、<InlineMath math="F = I - G" /> とおく。このとき、<InlineMath math="F" /> は <InlineMath math="X" /> から <InlineMath math="X" /> への全単射であり、次が成り立つことを証明せよ。（4-1 関数解析 の Theorem 2.5-1）</p>
                    <BlockMath math="(1 - k)\|x - y\| \le \|Fx - Fy\| \le (1 + k)\|x - y\|" />
                    <ExerciseSolution>
                        <p>不等式を先に示す。<InlineMath math="Fx - Fy = (x - y) - (Gx - Gy)" /> なので、三角不等式から、次を得る。</p>
                        <BlockMath math="\|x - y\| - k\|x - y\| \le \|Fx - Fy\| \le \|x - y\| + k\|x - y\|" />
                        <p>左側の不等式から、<InlineMath math="Fx = Fy" /> ならば <InlineMath math="x = y" /> なので、<InlineMath math="F" /> は単射である。</p>
                        <p>全射を示す。<InlineMath math="y \in X" /> を任意にとり、<InlineMath math="S_y(x) = Gx + y" /> と定める。<InlineMath math="\|S_yx - S_yx'\| = \|Gx - Gx'\| \le k\|x - x'\|" /> なので、<InlineMath math="S_y" /> は縮小写像である。バナッハの不動点定理から、<InlineMath math="x = Gx + y" /> となる <InlineMath math="x" /> が存在する。このとき <InlineMath math="Fx = x - Gx = y" /> である。</p>
                        <p>したがって、<InlineMath math="F" /> は全単射であり、上の不等式から、<InlineMath math="F" /> とその逆写像はともにリプシッツ連続である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
