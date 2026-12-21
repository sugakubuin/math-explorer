import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EuclideanDecoding() {
    const th = 'border border-slate-300 dark:border-slate-600 px-4 py-1';
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§5.5 では、誤り位置多項式を、バーレカンプ＝マッシーのアルゴリズムで求めました。この節では、同じ多項式を、ユークリッドの互除法で求める方法を述べます。誤り位置多項式 <InlineMath math="\sigma" />、誤り評価多項式 <InlineMath math="\Omega" />、シンドローム多項式 <InlineMath math="S" /> は、キー方程式という 1 つの合同式で結ばれます。この式は、2 つの多項式 <InlineMath math="x^{2t}" /> と <InlineMath math="S" /> の最大公約数の計算（互除法）の途中の式として現れます。</p>

            <p className="leading-relaxed">互除法は、環論で学んだ、多項式環のユークリッドの互除法です。ここでは、その途中の剰余と、係数の多項式を記録する拡張版を使います。誤り位置多項式と誤り評価多項式が、同時に、互除法の 1 ステップから読み取れることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キー方程式</h2>

            <ContentBox type="theorem" title="Theorem 6.4-1 (キー方程式)">
                <p><InlineMath math="v \le t" /> 個の誤りに対し、シンドローム多項式 <InlineMath math="\displaystyle S(x) = \sum_{l=1}^{2t} S_l x^{l-1}" />、誤り位置多項式 <InlineMath math="\sigma" />、誤り評価多項式 <InlineMath math="\Omega" /> は、次を満たす。</p>
                <BlockMath math="\sigma(x)\, S(x) \equiv \Omega(x) \pmod{x^{2t}}" />
                <p>ここで、<InlineMath math="\deg \Omega < \deg \sigma = v \le t" /> で、<InlineMath math="\sigma" /> と <InlineMath math="\Omega" /> は互いに素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合同式は、Definition 5.6-1 による。Theorem 5.6-1 の証明で見たとおり、<InlineMath math="\displaystyle \Omega = \sum_j Y_j X_j \prod_{k \ne j}(1 - X_k x)" /> で、次数は <InlineMath math="v - 1 < v" /> である。</p>
                <p className="mt-2"><InlineMath math="\sigma" /> の根は、<InlineMath math="X_j^{-1}" /> だけである。<InlineMath math="x = X_j^{-1}" /> での <InlineMath math="\Omega" /> の値は、<InlineMath math="\displaystyle Y_j X_j \prod_{k \ne j}(1 - X_k X_j^{-1})" /> で、<InlineMath math="Y_j \ne 0" />、<InlineMath math="X_j \ne 0" />、<InlineMath math="X_k \ne X_j" /> なので 0 でない。したがって、<InlineMath math="\sigma" /> と <InlineMath math="\Omega" /> は共通の根をもたず、互いに素である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-1 (F_7 上の [6, 2, 5] 符号)">
                <p>Example 5.6-3 の符号（<InlineMath math="t = 2" />）で、シンドロームは <InlineMath math="(S_1, S_2, S_3, S_4) = (5, 0, 3, 0)" /> なので、<InlineMath math="S(x) = 5 + 3x^2" /> である。<InlineMath math="\sigma = 1 + 5x^2" />、<InlineMath math="\Omega = 5" /> で、次が確かめられる。</p>
                <BlockMath math="\sigma S = (1 + 5x^2)(5 + 3x^2) = 5 + 28 x^2 + 15 x^4 \equiv 5 \pmod{x^4}" />
                <p>この合同式は、<InlineMath math="\Omega = 5" /> に一致する。また、<InlineMath math="\deg \Omega = 0 < \deg \sigma = 2" /> で、<InlineMath math="\sigma" /> と <InlineMath math="\Omega" /> は互いに素である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡張ユークリッドアルゴリズムによる解法</h2>

            <p className="leading-relaxed">キー方程式の解は、<InlineMath math="x^{2t}" /> と <InlineMath math="S" /> に拡張ユークリッドアルゴリズムを適用して得られます。互除法の剰余を <InlineMath math="r_i" /> とし、<InlineMath math="r_{-1} = x^{2t}" />、<InlineMath math="r_0 = S" /> から始めて、<InlineMath math="r_{i-2} = q_i r_{i-1} + r_i" />（<InlineMath math="\deg r_i < \deg r_{i-1}" />）で順に定めます。各 <InlineMath math="r_i" /> を、<InlineMath math="x^{2t}" /> と <InlineMath math="S" /> の 1 次結合として、次のように書きます。</p>

            <BlockMath math="r_i = s_i\, x^{2t} + u_i\, S" />

            <p className="leading-relaxed">ここで、<InlineMath math="s_{-1} = 1,\ u_{-1} = 0,\ s_0 = 0,\ u_0 = 1" /> で、<InlineMath math="s_i = s_{i-2} - q_i s_{i-1}" />、<InlineMath math="u_i = u_{i-2} - q_i u_{i-1}" /> です。次の補題が、係数の次数と、行列式を与えます。</p>

            <ContentBox type="lemma" title="Lemma 6.4-1 (拡張ユークリッドアルゴリズムの性質)">
                <p>上のように定めると、<InlineMath math="i \ge 0" /> について、次が成り立つ。</p>
                <BlockMath math="\deg u_i + \deg r_{i-1} = 2t, \qquad s_i u_{i-1} - s_{i-1} u_i = \pm 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次数の式を、<InlineMath math="i" /> についての帰納法で示す。<InlineMath math="i = 0" /> では、<InlineMath math="\deg u_0 = 0" />、<InlineMath math="\deg r_{-1} = 2t" /> で成り立つ。<InlineMath math="i \ge 1" /> では、<InlineMath math="\deg q_i = \deg r_{i-2} - \deg r_{i-1}" /> で、帰納法の仮定から <InlineMath math="\deg u_{i-1} = 2t - \deg r_{i-2} > \deg u_{i-2}" /> なので、<InlineMath math="\deg u_i = \deg q_i + \deg u_{i-1} = 2t - \deg r_{i-1}" /> である。</p>
                <p className="mt-2">行列式の式は、<InlineMath math="s_i u_{i-1} - s_{i-1} u_i = s_{i-2} u_{i-1} - s_{i-1} u_{i-2} = -(s_{i-1} u_{i-2} - s_{i-2} u_{i-1})" /> と変形できるので、符号を反転しながら、<InlineMath math="i = 0" /> の値 <InlineMath math="s_0 u_{-1} - s_{-1} u_0 = -1" /> に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 6.4-1 の <InlineMath math="S = 3x^2 + 5" /> に、アルゴリズムを実際に適用して、表を作ります。</p>

            <ContentBox type="example" title="Example 6.4-2 (F_7 での拡張ユークリッド)">
                <p><InlineMath math="t = 2" />、<InlineMath math="r_{-1} = x^4" />、<InlineMath math="r_0 = 3x^2 + 5" /> である。<InlineMath math="x^4 = 5x^2 \cdot (3x^2 + 5) + 3x^2" /> より <InlineMath math="q_1 = 5x^2" /> で、<InlineMath math="r_1 = 3x^2" />、<InlineMath math="u_1 = 0 - 5x^2 = 2x^2" /> である。次に、<InlineMath math="3x^2 + 5 = 1 \cdot 3x^2 + 5" /> より <InlineMath math="q_2 = 1" /> で、<InlineMath math="r_2 = 5" />、<InlineMath math="u_2 = 1 - 2x^2 = 1 + 5x^2" /> である。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}><InlineMath math="i" /></th>
                                <th className={th}><InlineMath math="q_i" /></th>
                                <th className={th}><InlineMath math="r_i" /></th>
                                <th className={th}><InlineMath math="u_i" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className={th}>−1</td><td className={th}>―</td><td className={th}><InlineMath math="x^4" /></td><td className={th}><InlineMath math="0" /></td></tr>
                            <tr><td className={th}>0</td><td className={th}>―</td><td className={th}><InlineMath math="3x^2 + 5" /></td><td className={th}><InlineMath math="1" /></td></tr>
                            <tr><td className={th}>1</td><td className={th}><InlineMath math="5x^2" /></td><td className={th}><InlineMath math="3x^2" /></td><td className={th}><InlineMath math="2x^2" /></td></tr>
                            <tr><td className={th}>2</td><td className={th}><InlineMath math="1" /></td><td className={th}><InlineMath math="5" /></td><td className={th}><InlineMath math="1 + 5x^2" /></td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">次数の関係 <InlineMath math="\deg u_i + \deg r_{i-1} = 4" /> が、<InlineMath math="i = 1" />（<InlineMath math="2 + 2" />）、<InlineMath math="i = 2" />（<InlineMath math="2 + 2" />）で成り立っている。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、復号の主張です。<InlineMath math="r_i" /> の次数が、初めて <InlineMath math="t" /> 未満になる段階で、<InlineMath math="u_i" /> と <InlineMath math="r_i" /> が、定数倍を除いて、誤り位置多項式と誤り評価多項式になります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (ユークリッドの互除法による復号)">
                <p><InlineMath math="v \le t" /> 個の誤りがあるとする。<InlineMath math="\deg r_i < t" /> となる最初の <InlineMath math="i" /> について、定数 <InlineMath math="c \ne 0" /> があり、次が成り立つ。</p>
                <BlockMath math="\sigma = c\, u_i, \qquad \Omega = c\, r_i" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma S \equiv \Omega \pmod{x^{2t}}" /> より、<InlineMath math="\sigma S - \Omega = a\,x^{2t}" /> となる多項式 <InlineMath math="a" /> がある。すなわち、<InlineMath math="\Omega = (-a)\,x^{2t} + \sigma S" /> で、組 <InlineMath math="(-a, \sigma)" /> を、<InlineMath math="(x^{2t}, S)" /> にかける形である。</p>
                <p className="mt-2">Lemma 6.4-1 により、行列 <InlineMath math="P = \begin{pmatrix} s_i & u_i \\ s_{i-1} & u_{i-1} \end{pmatrix}" /> の行列式は <InlineMath math="\pm 1" /> で、<InlineMath math="P^{-1}" /> の成分は多項式である。そこで、<InlineMath math="(-a,\ \sigma) = (\alpha,\ \beta)\,P" /> となる多項式 <InlineMath math="\alpha, \beta" /> をとると、次が成り立つ。</p>
                <BlockMath math="\sigma = \alpha\, u_i + \beta\, u_{i-1}, \qquad \Omega = \alpha\, r_i + \beta\, r_{i-1}" />
                <p>最初の <InlineMath math="i" /> のとり方から、<InlineMath math="\deg r_{i-1} \ge t" /> で、<InlineMath math="\deg r_i < t" /> である。<InlineMath math="\beta \ne 0" /> と仮定する。<InlineMath math="\deg \Omega < v \le t \le \deg(\beta r_{i-1})" /> なので、<InlineMath math="\alpha r_i" /> と <InlineMath math="\beta r_{i-1}" /> の次数は等しく、<InlineMath math="\deg \alpha > \deg \beta" /> である（<InlineMath math="\deg r_i < \deg r_{i-1}" /> による）。また、<InlineMath math="\deg u_i > \deg u_{i-1}" /> なので、<InlineMath math="\deg(\alpha u_i) > \deg(\beta u_{i-1})" /> で、</p>
                <BlockMath math="\begin{aligned} \deg \sigma &= \deg \alpha + \deg u_i \\ &= \deg \beta + \deg r_{i-1} - \deg r_i \\ &\qquad + 2t - \deg r_{i-1} \\ &= \deg \beta + 2t - \deg r_i > t \end{aligned}" />
                <p>となる。これは <InlineMath math="\deg \sigma = v \le t" /> に反する。よって <InlineMath math="\beta = 0" /> で、<InlineMath math="\sigma = \alpha u_i" />、<InlineMath math="\Omega = \alpha r_i" /> である。<InlineMath math="\sigma" /> と <InlineMath math="\Omega" /> は互いに素なので、<InlineMath math="\alpha" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を使って、Example 6.4-1 の符号の復号を、最後まで行います。</p>

            <ContentBox type="example" title="Example 6.4-3 (ユークリッド法による復号)">
                <p>Example 6.4-2 の表で、<InlineMath math="\deg r_2 = 0 < t = 2" /> で、初めて条件を満たすのは <InlineMath math="i = 2" /> である。<InlineMath math="u_2 = 1 + 5x^2" /> の定数項が 1 なので、<InlineMath math="c = 1" /> として、<InlineMath math="\sigma = 1 + 5x^2" />、<InlineMath math="\Omega = 5" /> が得られる。これは、Example 5.6-3 の値に一致する。</p>
                <p className="mt-2">受信語は <InlineMath math="y = (4, 1, 5, 2, 5, 1)" /> である。<InlineMath math="\sigma(\alpha^{-i}) = 1 + 5 \cdot 3^{-2i}" /> が 0 になるのは、<InlineMath math="i = 1, 4" /> である。誤り値は、フォーニーの公式により <InlineMath math="Y = 2, 5" /> と求まる（Example 5.6-3）。よって、位置 1 から 2、位置 4 から 5 を引くと、<InlineMath math="(4, 1 - 2, 5, 2, 5 - 5, 1) = (4, 6, 5, 2, 0, 1)" /> となり、符号語が復元される。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="バーレカンプ＝マッシーとの同値性と計算量の比較">
                <p>ユークリッドの互除法による方法と、バーレカンプ＝マッシーのアルゴリズムは、同じ誤り位置多項式を求めるので、本質的に同値です。実際、どちらも、シンドロームを生成する最短の LFSR を求める問題の解法です。</p>
                <p>計算量は、どちらも <InlineMath math="O(t^2)" /> 回の演算です。ユークリッドの方法は、多項式の割り算で書けるので、<InlineMath math="\sigma" /> と <InlineMath math="\Omega" /> を同時に得られる利点があります。バーレカンプ＝マッシーは、レジスタの更新だけで済み、回路にしやすい利点があります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、キー方程式と、拡張ユークリッドアルゴリズムによる RS 符号の復号を示しました。最後の節では、一意に復号できる半径を超えて、複数の候補を出力するリスト復号を調べます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>キー方程式 <InlineMath math="\sigma S \equiv \Omega \pmod{x^{2t}}" /> で、<InlineMath math="\deg \Omega < \deg \sigma \le t" /> である（Theorem 6.4-1）。</li>
                    <li>拡張ユークリッドアルゴリズムの係数 <InlineMath math="u_i" /> は、次数の関係式と行列式の関係式を満たす（Lemma 6.4-1）。</li>
                    <li><InlineMath math="\deg r_i < t" /> となる最初の <InlineMath math="i" /> で、<InlineMath math="\sigma, \Omega" /> が定数倍を除いて得られる（Theorem 6.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
