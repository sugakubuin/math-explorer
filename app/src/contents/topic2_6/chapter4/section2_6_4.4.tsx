import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GeneralSolutionOfOrderN() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.1〜§4.3 では、特性根が実数の単根、実数の重根、複素数の根の場合をそれぞれ扱いました。本節ではこれらをまとめ、任意の定数係数斉次線形方程式の基本解系を完全に記述します。後半では、この結果を振動の物理モデルに当てはめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般解の完全な記述</h2>

            <p>
                実数係数の多項式は、複素数の範囲で1次式の積に分解でき（代数学の基本定理）、実数でない根は共役な対で現れます。根の種類ごとに作った関数を集めれば、ちょうど <InlineMath math="n" /> 個の実数値関数が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (定数係数斉次方程式の基本解系)">
                <p>実数係数の <InlineMath math="n" /> 次の特性多項式 <InlineMath math="p" /> の相異なる実数根を <InlineMath math="\lambda_1, \ldots, \lambda_r" />（重複度 <InlineMath math="m_1, \ldots, m_r" />）、相異なる共役な複素根の対を <InlineMath math="\alpha_l \pm i\beta_l" />（<InlineMath math="\beta_l > 0" />、重複度 <InlineMath math="n_l" />、<InlineMath math="1 \leq l \leq s" />）とする。次の <InlineMath math="n" /> 個の実数値関数は <InlineMath math="p(D)y = 0" /> の基本解系をなす。</p>
                <p className="mt-2">(1) 各 <InlineMath math="j" /> について <InlineMath math="x^ke^{\lambda_jx}" />（<InlineMath math="0 \leq k \leq m_j - 1" />）</p>
                <p className="mt-2">(2) 各 <InlineMath math="l" /> について <InlineMath math="x^ke^{\alpha_lx}\cos\beta_lx" />、<InlineMath math="x^ke^{\alpha_lx}\sin\beta_lx" />（<InlineMath math="0 \leq k \leq n_l - 1" />）</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>根の重複度の合計は <InlineMath math="n" /> なので、<InlineMath math="m_1 + \cdots + m_r + 2(n_1 + \cdots + n_s) = n" /> であり、関数はちょうど <InlineMath math="n" /> 個ある。Theorem 4.2-1 と Theorem 4.3-2 より、どれも解である。</p>
                <p className="mt-2">一次独立性を示す。実数 <InlineMath math="c_{jk}" />、<InlineMath math="a_{lk}" />、<InlineMath math="b_{lk}" /> について</p>
                <BlockMath math="\begin{aligned} &\sum_{j,k}c_{jk}x^ke^{\lambda_jx} \\ &\quad + \sum_{l,k}x^ke^{\alpha_lx}\bigl(a_{lk}\cos\beta_lx + b_{lk}\sin\beta_lx\bigr) \\ &\quad = 0 \end{aligned}" />
                <p className="mt-2">とする。<InlineMath math="\cos\theta = (e^{i\theta} + e^{-i\theta})/2" />、<InlineMath math="\sin\theta = (e^{i\theta} - e^{-i\theta})/(2i)" /> を使うと</p>
                <BlockMath math="\begin{aligned} e^{\alpha x}(a\cos\beta x + b\sin\beta x) &= \frac{a - ib}{2}e^{(\alpha + i\beta)x} \\ &\quad + \frac{a + ib}{2}e^{(\alpha - i\beta)x} \end{aligned}" />
                <p className="mt-2">と書けるので、関係式は、相異なる複素数 <InlineMath math="\lambda_j" />、<InlineMath math="\alpha_l \pm i\beta_l" /> と複素数係数の多項式による <InlineMath math="\displaystyle \sum_\mu P_\mu(x)e^{\mu x} = 0" /> の形になる。Theorem 4.2-2 の証明の主張は、§4.3 で述べたとおり複素数の指数と複素数係数の多項式に対しても成り立つ（<InlineMath math="|e^{\mu x}| = e^{(\operatorname{Re}\mu)x} \neq 0" /> であることにも注意する）。よってすべての <InlineMath math="P_\mu" /> は 0 である。</p>
                <p className="mt-2"><InlineMath math="e^{\lambda_jx}" /> の係数多項式が 0 であることから <InlineMath math="c_{jk} = 0" /> である。<InlineMath math="e^{(\alpha_l + i\beta_l)x}" /> の係数多項式が 0 であることから <InlineMath math="(a_{lk} - ib_{lk})/2 = 0" />、すなわち <InlineMath math="a_{lk} = b_{lk} = 0" /> である。したがって <InlineMath math="n" /> 個の関数は一次独立であり、解空間の次元は <InlineMath math="n" /> なので基本解系をなす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理により、定数係数斉次方程式を解く問題は、特性方程式の根を重複度まで含めて求める問題に完全に帰着しました。実数の重根と複素数の根が混在する例を見てみましょう。
            </p>

            <ContentBox type="example" title="Example 4.4-1 (実重根と複素根の混在)">
                <p><InlineMath math="y^{(4)} - 2y''' + 5y'' - 8y' + 4y = 0" /> を考える。特性多項式は</p>
                <BlockMath math="\begin{aligned} \lambda^4 - 2\lambda^3 + 5\lambda^2 - 8\lambda + 4 &= (\lambda^2 - 2\lambda + 1)(\lambda^2 + 4) \\ &= (\lambda - 1)^2(\lambda^2 + 4) \end{aligned}" />
                <p className="mt-2">と因数分解できる（右辺を展開して確かめられる）。根は <InlineMath math="1" />（2重根）と <InlineMath math="\pm 2i" /> である。Theorem 4.4-1 より基本解系は <InlineMath math="\{e^x, xe^x, \cos 2x, \sin 2x\}" /> であり、一般解は</p>
                <BlockMath math="y = (c_1 + c_2x)e^x + c_3\cos 2x + c_4\sin 2x" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                実際の計算では、特性方程式の根を求めるところが最も難しい部分になります。
            </p>

            <ContentBox type="remark" title="特性方程式の根を求める難しさ">
                <p>2次方程式には解の公式があり、3次・4次方程式にもカルダノやフェラーリの公式があります。しかし5次以上の方程式には、係数の四則演算とべき根だけで根を表す一般的な公式が存在しません（アーベル＝ルフィニの定理）。そのため実際の応用では、特性方程式の根を数値計算で求めます。また、根がすべて負の実部をもつかどうかだけを知りたい場合には、根を求めずに係数から判定する方法（ラウス＝フルビッツの判定法）もあり、§7.2 の安定性の判定と関係しています。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">振動の物理モデル</h2>

            <p>
                定数係数の2階方程式は、ばね・おもり系の振動を記述します。質量 <InlineMath math="m" /> のおもりがばね定数 <InlineMath math="k" /> のばねにつながれ、速度に比例する抵抗 <InlineMath math="c" /> を受けるとき、つり合いの位置からの変位 <InlineMath math="y" /> は <InlineMath math="my'' + cy' + ky = 0" /> をみたします。<InlineMath math="m" /> で割ると、次の二つの例の形になります。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (単振動)">
                <p><InlineMath math="\omega > 0" /> とし、抵抗のない場合の方程式 <InlineMath math="y'' + \omega^2y = 0" /> を考える。特性根は <InlineMath math="\pm i\omega" /> であり、一般解は</p>
                <BlockMath math="y = c_1\cos\omega x + c_2\sin\omega x" />
                <p className="mt-2">である。<InlineMath math="(c_1, c_2) \neq (0, 0)" /> のとき、<InlineMath math="A = \sqrt{c_1^2 + c_2^2}" /> とし、<InlineMath math="\cos\varphi = c_1/A" />、<InlineMath math="\sin\varphi = c_2/A" /> となる角 <InlineMath math="\varphi" /> をとると、加法定理より</p>
                <BlockMath math="\begin{aligned} A\cos(\omega x - \varphi) &= A(\cos\omega x\cos\varphi + \sin\omega x\sin\varphi) \\ &= c_1\cos\omega x + c_2\sin\omega x \end{aligned}" />
                <p className="mt-2">となる。解は振幅 <InlineMath math="A" />、初期位相 <InlineMath math="\varphi" />、周期 <InlineMath math="2\pi/\omega" /> の単振動である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (減衰振動の3つの場合)">
                <p><InlineMath math="\gamma > 0" />、<InlineMath math="\omega_0 > 0" /> とし、<InlineMath math="y'' + 2\gamma y' + \omega_0^2y = 0" /> を考える。特性根は <InlineMath math="\lambda = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\gamma > \omega_0" />（過減衰）：相異なる2つの負の実数根 <InlineMath math="\lambda_\pm = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}" /> をもち、基本解系は <InlineMath math="\{e^{\lambda_+x}, e^{\lambda_-x}\}" /> である。たとえば <InlineMath math="\omega_0 = 1" />、<InlineMath math="\gamma = 2" /> では <InlineMath math="\lambda_\pm = -2 \pm \sqrt{3}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\gamma = \omega_0" />（臨界減衰）：2重根 <InlineMath math="-\gamma" /> をもち、基本解系は <InlineMath math="\{e^{-\gamma x}, xe^{-\gamma x}\}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\gamma < \omega_0" />（不足減衰）：<InlineMath math="\omega_1 = \sqrt{\omega_0^2 - \gamma^2}" /> として根は <InlineMath math="-\gamma \pm i\omega_1" /> であり、基本解系は <InlineMath math="\{e^{-\gamma x}\cos\omega_1x, e^{-\gamma x}\sin\omega_1x\}" /> である。たとえば <InlineMath math="\omega_0 = 1" />、<InlineMath math="\gamma = 0.6" /> では <InlineMath math="\omega_1 = 0.8" /> である。</p>
                <p className="mt-2">どの場合も特性根の実部は負なので、すべての解は <InlineMath math="x \to \infty" /> で 0 に収束する。振動しながら減衰するのは (3) だけであり、(1)、(2) ではつり合いの位置を高々1回しか通り過ぎない。</p>

            </ContentBox>

            <p>
                Example 4.4-3 の3つの場合の境目である臨界減衰は、振動せずに最も速くつり合いの位置に戻る状態として、ドアクローザーや計測器の針の設計に使われています。ここまでは外から力が加わらない場合でした。
            </p>

            <ContentBox type="remark" title="強制振動と共鳴への予告">
                <p>おもりに外から周期的な力 <InlineMath math="F\cos\Omega x" /> が加わると、方程式は非斉次方程式 <InlineMath math="y'' + 2\gamma y' + \omega_0^2y = F\cos\Omega x" /> になります。特に抵抗がなく（<InlineMath math="\gamma = 0" />）、外力の角振動数 <InlineMath math="\Omega" /> が固有の角振動数 <InlineMath math="\omega_0" /> に一致すると、振幅が時間に比例して増え続ける共鳴が起こります。非斉次方程式の特殊解の求め方と共鳴の計算は、§5.1 で扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「<InlineMath math="n" />階方程式の一般解の構造」について見てきました。最後に、要点をまとめておきます。次の §4.5 では「コーシー＝オイラー方程式」を扱います。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実数係数の定数係数斉次方程式の基本解系は、実数根の <InlineMath math="x^ke^{\lambda x}" /> と複素根の対の <InlineMath math="x^ke^{\alpha x}\cos\beta x" />、<InlineMath math="x^ke^{\alpha x}\sin\beta x" /> を重複度の分だけ集めて得られる（Theorem 4.4-1）。</li>
                    <li>一次独立性は、三角関数を複素指数関数で書き直して示す。</li>
                    <li>単振動 <InlineMath math="y'' + \omega^2y = 0" /> の解は <InlineMath math="A\cos(\omega x - \varphi)" /> と書ける。</li>
                    <li>減衰振動は特性根の種類に応じて過減衰・臨界減衰・不足減衰に分かれ、どの場合も解は 0 に収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
