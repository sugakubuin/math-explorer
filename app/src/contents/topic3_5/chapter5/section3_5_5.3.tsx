import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EigenvalueEigenfunctionProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §5.2 の自己共役性から、SL 問題の固有値と固有関数の基本性質が導かれます。この節では、固有値が実数であること、固有関数が重み <InlineMath math="w" /> について直交すること、各固有値の固有関数が定数倍を除いて一つしかないことを証明します。以下、正則な SL 問題（Definition 5.2-1）を考えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実対称行列の固有値は実数で、異なる固有値の固有ベクトルは直交します。SL 問題でも、内積を重み付きの積分に置き換えると、まったく同じ性質が成り立ちます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値の実数性と直交性</h2>

            <p className="leading-relaxed">
                ラグランジュの恒等式（Theorem 5.2-1）は、計算を見ればわかるように複素数値の関数でもそのまま成り立ちます。これを固有関数とその複素共役に使います。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (固有値の実数性)">
                <p>正則な SL 問題の固有値はすべて実数である。また、各固有値に対して実数値の固有関数がとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda" /> を固有値、<InlineMath math="\phi" /> を（複素数値でもよい）固有関数とし、<InlineMath math="\ell[y] = (py')' + qy" /> とおくと <InlineMath math="\ell[\phi] = -\lambda w\phi" /> である。<InlineMath math="p, q, w" /> と境界条件の係数は実数なので、複素共役をとると <InlineMath math="\ell[\bar{\phi}] = -\bar{\lambda}w\bar{\phi}" /> であり、<InlineMath math="\bar{\phi}" /> も同じ境界条件を満たす。Theorem 5.2-1 で <InlineMath math="u = \phi" />、<InlineMath math="v = \bar{\phi}" /> とすると</p>
                <BlockMath math="0 = \int_a^b(\ell[\phi]\bar{\phi} - \phi\ell[\bar{\phi}])\,dx = (\bar{\lambda} - \lambda)\int_a^bw|\phi|^2\,dx" />
                <p>である。<InlineMath math="w > 0" />、<InlineMath math="\phi \not\equiv 0" /> なので積分は正であり、<InlineMath math="\lambda = \bar{\lambda}" /> である。<InlineMath math="\lambda" /> が実数なら <InlineMath math="\mathrm{Re}\,\phi" /> と <InlineMath math="\mathrm{Im}\,\phi" /> はどちらも方程式と境界条件を満たし、少なくとも一方は 0 でないので、実数値の固有関数がとれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                同じ計算を、異なる固有値の固有関数の組に使います。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (固有関数の直交性)">
                <p><InlineMath math="\phi_m, \phi_n" /> をそれぞれ異なる固有値 <InlineMath math="\lambda_m \neq \lambda_n" /> の実数値の固有関数とすると</p>
                <BlockMath math="\int_a^b\phi_m(x)\phi_n(x)w(x)\,dx = 0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-1 で <InlineMath math="u = \phi_m" />、<InlineMath math="v = \phi_n" /> とすると、<InlineMath math="\ell[\phi_m] = -\lambda_mw\phi_m" />、<InlineMath math="\ell[\phi_n] = -\lambda_nw\phi_n" /> なので</p>
                <BlockMath math="0 = (\lambda_n - \lambda_m)\int_a^b\phi_m\phi_nw\,dx" />
                <p>である。<InlineMath math="\lambda_m \neq \lambda_n" /> なので積分は 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                三角関数の直交性は積和公式からも確かめられますが、定理は固有関数が初等関数で書けない場合にも直交性を保証します。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (直交性の確認)">
                <p>ディリクレ条件の固有関数 <InlineMath math="\sin m\pi x" />、<InlineMath math="\sin n\pi x" />（<InlineMath math="m \neq n" />）について、積和公式から</p>
                <BlockMath math="\begin{aligned} &\int_0^1\sin m\pi x\sin n\pi x\,dx \\ &= \frac{1}{2}\int_0^1\big(\cos(m - n)\pi x - \cos(m + n)\pi x\big)\,dx \\ &= 0 \end{aligned}" />
                <p>である。Example 5.2-1 のロバン条件の固有値 <InlineMath math="\mu_n^2" /> は <InlineMath math="\tan\mu = -\mu" /> の正の根で、数値的に <InlineMath math="\mu_1 \approx 2.029" />、<InlineMath math="\mu_2 \approx 4.913" /> である。固有関数 <InlineMath math="\sin\mu_1x" /> と <InlineMath math="\sin\mu_2x" /> の積の <InlineMath math="[0, 1]" /> での数値積分は、丸め誤差の範囲で 0 になり、Theorem 5.3-2 と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">固有値が実数で固有関数が直交することは、対称性から直接従いました。次の性質には、2階の方程式の初期値問題の解が一意であるという事実も使います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値の定性的性質</h2>

            <p className="leading-relaxed">
                分離型境界条件は端点で 1 つの条件しか課さないので、各固有値の固有関数は本質的に一つに限られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (固有値の単純性と下界)">
                <p>(1) 正則な SL 問題の各固有値について、固有関数は定数倍を除いて一意である（固有空間は 1 次元）。</p>
                <p>(2) ディリクレ条件 <InlineMath math="y(a) = y(b) = 0" /> のもとでは、すべての固有値 <InlineMath math="\lambda" /> は <InlineMath math="\displaystyle \lambda > \min_{[a,b]}(-q/w)" /> を満たす。特に <InlineMath math="q \le 0" /> なら固有値は正である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\phi_1, \phi_2" /> を同じ固有値 <InlineMath math="\lambda" /> の固有関数とする。Theorem 5.2-1 の証明と同様に、境界条件からベクトル <InlineMath math="(\phi_1(a), \phi_1'(a))" /> と <InlineMath math="(\phi_2(a), \phi_2'(a))" /> はどちらも <InlineMath math="(\alpha_1, \alpha_2) \neq 0" /> に直交するので平行である。<InlineMath math="\phi_1 \not\equiv 0" /> なので、ODE の解の一意性から <InlineMath math="(\phi_1(a), \phi_1'(a)) \neq 0" /> であり、<InlineMath math="(\phi_2(a), \phi_2'(a)) = c(\phi_1(a), \phi_1'(a))" /> となる定数 <InlineMath math="c" /> がある。<InlineMath math="\phi_2 - c\phi_1" /> は同じ方程式を満たし、<InlineMath math="x = a" /> での値と微分係数が 0 なので、解の一意性から恒等的に 0 である。</p>
                <p>(2) 実数値の固有関数 <InlineMath math="y" /> に対して、方程式に <InlineMath math="y" /> を掛けて積分し、<InlineMath math="(py')'y" /> の項を部分積分すると、<InlineMath math="y(a) = y(b) = 0" /> から境界項は消えて</p>
                <BlockMath math="\lambda\int_a^bwy^2\,dx = \int_a^bpy'^2\,dx + \int_a^b(-q)y^2\,dx" />
                <p>を得る。<InlineMath math="y" /> は両端で 0 だが恒等的に 0 ではないので <InlineMath math="y' \not\equiv 0" /> であり、第 1 項は正である。第 2 項は <InlineMath math="\min(-q/w)\int wy^2" /> 以上なので、<InlineMath math="\lambda > \min(-q/w)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                分離型でない境界条件では、単純性が成り立たないことがあります。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (単純性の成立と破綻)">
                <p><InlineMath math="y'' + \lambda y = 0" />、<InlineMath math="y(0) = y(\pi) = 0" /> の固有値 <InlineMath math="n^2" /> は <InlineMath math="q = 0" /> なので正であり（Theorem 5.3-3 (2)）、固有関数は <InlineMath math="\sin nx" /> の定数倍だけである。</p>
                <p>一方、周期境界条件 <InlineMath math="y(-\pi) = y(\pi)" />、<InlineMath math="y'(-\pi) = y'(\pi)" /> は 2 つの端点の値を結びつけるので分離型ではない。このとき固有値 <InlineMath math="n^2" />（<InlineMath math="n \ge 1" />）には <InlineMath math="\cos nx" /> と <InlineMath math="\sin nx" /> の 2 つの独立な固有関数が対応し、固有空間は 2 次元である。これはフーリエ級数で余弦と正弦の両方が必要なことに対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値が1つの固有関数しかもたないので、固有値を小さい順に並べれば、固有関数にも自然に番号が付きます。次節では、この列を使って関数を展開します。</p>

            <p className="leading-relaxed">
                固有値と固有関数には、さらに次のような定性的性質があります。
            </p>

            <ContentBox type="remark" title="振動定理">
                <p>正則な SL 問題の固有値は可算無限個あり、<InlineMath math="\lambda_1 < \lambda_2 < \cdots" />、<InlineMath math="\lambda_n \to \infty" /> と並べられます。さらに <InlineMath math="n" /> 番目の固有関数は開区間 <InlineMath math="(a, b)" /> にちょうど <InlineMath math="n - 1" /> 個の零点を持ちます（シュトゥルムの振動定理）。<InlineMath math="\sin n\pi x" /> がその典型例です。これらの証明には、シュトゥルムの比較定理やプリュファー変換などの道具が必要であり、特殊関数論や関数解析で扱われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「固有値と固有関数の性質」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「固有関数展開と完全性」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則な SL 問題の固有値はすべて実数で、固有関数は実数値にとれる。</li>
                    <li>異なる固有値の固有関数は、重み <InlineMath math="w" /> について直交する。</li>
                    <li>分離型境界条件のもとで、各固有値の固有空間は 1 次元である。</li>
                    <li>ディリクレ条件では固有値は <InlineMath math="\min(-q/w)" /> より大きく、固有値は無限個あって <InlineMath math="\lambda_n \to \infty" /> となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
