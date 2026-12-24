import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EellsSampsonExistence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">閉じた多様体の間の写像の、あるホモトピー類に、調和写像が存在するでしょうか。エネルギーの最小点を直接求める方法（直接法）は、写像が不連続な弱解に収束する可能性があり、滑らかさを示すのが難しくなります。イールズとサンプソン（1964）は、別の方法として、写像を、エネルギーが減る向きに、時間とともに連続的に変形する、熱方程式に類似した方程式（調和写像熱流）を考え、時間無限大での極限として調和写像を得ました。</p>

            <p className="leading-relaxed">この節では、調和写像熱流を定義し、エネルギーが単調に減ることを示します。次に、エネルギー密度が満たす方程式を、前の節のボホナーの公式から導き、目標の断面曲率が非正のとき、エネルギー密度が有界に保たれることを示します。これを使って、イールズ＝サンプソンの存在定理を、放物型方程式の標準的な結果を引用しながら、証明します。以下、<InlineMath math="M" /> と <InlineMath math="N" /> は閉じたリーマン多様体で、<InlineMath math="m = \dim M" /> です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">調和写像熱流</h2>

            <p className="leading-relaxed">熱方程式 <InlineMath math="\partial_tu = \Delta u" /> は、ディリクレ積分の勾配流です。同様に、写像のエネルギーの勾配流を考えます。第一変分公式（Theorem 4.1-1）から、エネルギーが最も速く減る方向は、<InlineMath math="V = \tau(f)" /> です。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (調和写像熱流)">
                <p>写像の族 <InlineMath math="f: M \times [0, T) \to N" /> が、次の方程式を満たすとき、<InlineMath math="f_0" /> から出発する<b>調和写像熱流（harmonic map heat flow）</b>という。</p>
                <BlockMath math="\frac{\partial f}{\partial t} = \tau(f_t), \qquad f(\cdot, 0) = f_0" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (円周から円周への熱流)">
                <p><InlineMath math="M = N = S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> で、<InlineMath math="\tau(f) = f_{\theta\theta}" />（Example 4.1-2）である。初期値を、持ち上げて <InlineMath math="f_0(\theta) = k\theta + \varepsilon\sin\theta" />（<InlineMath math="k" /> は整数、<InlineMath math="\varepsilon" /> は実数）とする。熱方程式の解は、<InlineMath math="f_t(\theta) = k\theta + \varepsilon e^{-t}\sin\theta" /> で、これは <InlineMath math="\partial_tf = -\varepsilon e^{-t}\sin\theta = f_{\theta\theta}" /> を満たす。<InlineMath math="t \to \infty" /> で、<InlineMath math="f_t" /> は、調和写像 <InlineMath math="k\theta" /> に指数的に収束する。収束の速さ <InlineMath math="e^{-t}" /> は、<InlineMath math="S^1" /> の第 1 固有値 <InlineMath math="\lambda_1 = 1" /> による。</p>
            </ContentBox>

            <p className="leading-relaxed">エネルギーは、熱流に沿って、単調に減少します。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (エネルギーの散逸)">
                <p>調和写像熱流 <InlineMath math="f_t" /> に対し、次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}E(f_t) = -\int_M\bigl|\tau(f_t)\bigr|^2\,\mathrm{vol}_g = -\int_M\Bigl|\frac{\partial f}{\partial t}\Bigr|^2\mathrm{vol}_g \le 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.1-1 で、変分ベクトル場を <InlineMath math="V = \partial_tf = \tau(f)" /> とおくと、<InlineMath math="\dfrac{d}{dt}E = -\displaystyle\int\langle\tau, V\rangle = -\int|\tau|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周の熱流で、エネルギーの減り方を確かめます。</p>

            <ContentBox type="example" title="Example 4.3-2 (円周の熱流のエネルギー)">
                <p>Example 4.3-1 の <InlineMath math="f_t = k\theta + \varepsilon e^{-t}\sin\theta" /> では、<InlineMath math="f_\theta = k + \varepsilon e^{-t}\cos\theta" /> で、<InlineMath math="\displaystyle E(f_t) = \dfrac{1}{2}\displaystyle\int_0^{2\pi}(k + \varepsilon e^{-t}\cos\theta)^2\,d\theta = \pi k^2 + \dfrac{\pi}{2}\varepsilon^2e^{-2t}" /> である。<InlineMath math="k = 1" />、<InlineMath math="\varepsilon = 0.5" /> では、<InlineMath math="E(0) = \pi + \dfrac{\pi}{8} = 3.534" />、<InlineMath math="E(1) = \pi + \dfrac{\pi}{8}e^{-2} = 3.195" />、<InlineMath math="E(\infty) = \pi = 3.142" /> である。また、<InlineMath math="\dfrac{dE}{dt} = -\pi\varepsilon^2e^{-2t}" /> で、<InlineMath math="\displaystyle\int|\tau|^2 = \int\varepsilon^2e^{-2t}\sin^2\theta\,d\theta = \pi\varepsilon^2e^{-2t}" /> なので、Proposition 4.3-1 の等式が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">熱流の短時間存在は、放物型方程式の標準的な理論から従います。以降では、これを仮定して使います。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (短時間存在)">
                <p><InlineMath math="M" />、<InlineMath math="N" /> が閉じていて、<InlineMath math="f_0" /> が滑らかなとき、ある <InlineMath math="T > 0" /> が存在して、<InlineMath math="f_0" /> から出発する調和写像熱流が、<InlineMath math="M \times [0, T)" /> 上で滑らかな解として、一意的に存在する。さらに、<InlineMath math="[0, T)" /> が最大の存在区間で <InlineMath math="T < \infty" /> なら、<InlineMath math="\displaystyle\limsup_{t\to T}\sup_Me(f_t) = \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。調和写像熱流は、<InlineMath math="N" /> を <InlineMath math="\mathbb{R}^K" /> に埋め込んで書くと、<InlineMath math="\partial_tf = \Delta_Mf + A(f)(df, df)" />（<InlineMath math="A" /> は <InlineMath math="N" /> の第二基本形式）となり、主要部がラプラシアンの、準線形放物型方程式である。標準的な理論（ガレルキン近似や、不動点定理による）により、短時間に解が存在し、一意である。存在区間の最大性については、<InlineMath math="e(f_t)" /> が有界なら、放物型の評価で、すべての高階微分が有界となり、解を延長できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー密度の評価</h2>

            <p className="leading-relaxed">熱流に沿って、エネルギー密度 <InlineMath math="e = \frac12|df_t|^2" /> が満たす方程式を、ボホナーの公式から導きます。</p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (エネルギー密度の発展方程式)">
                <p>調和写像熱流 <InlineMath math="f_t" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\Bigl(\frac{\partial}{\partial t} - \Delta\Bigr)e = &-|\nabla df|^2 + \sum_{a, b}K^N|df(e_a) \wedge df(e_b)|^2 \\ &- \sum_a\bigl\langle df\bigl(\mathrm{Ric}^M(e_a)\bigr), df(e_a)\bigr\rangle\end{aligned}" />
                <p>ここで、最後の項は、断面曲率の記号を、Theorem 4.2-1 のとおりに略記したものである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \partial_te = \sum_a\langle\nabla^f_{\partial_t}df(e_a), df(e_a)\rangle = \sum_a\langle\nabla^f_{e_a}\partial_tf, df(e_a)\rangle = \sum_a\langle\nabla^f_{e_a}\tau(f), df(e_a)\rangle" /> である（Theorem 4.1-1 の証明と同様）。これを、Theorem 4.2-1 の <InlineMath math="\Delta e" /> の式に代入して、<InlineMath math="\displaystyle \sum_a\langle\nabla_{e_a}\tau, df(e_a)\rangle" /> を消去すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">目標の断面曲率が非正で、定義域のリッチ曲率が下に有界なら、<InlineMath math="e" /> の増加は、指数関数的に抑えられます。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (エネルギー密度の有界性)">
                <p><InlineMath math="K^N \le 0" /> で、<InlineMath math="\mathrm{Ric}^M \ge -\kappa g" />（<InlineMath math="\kappa \ge 0" />）とする。調和写像熱流 <InlineMath math="f_t" /> について、次が成り立つ。</p>
                <BlockMath math="\max_Me(f_t) \le e^{2\kappa t}\max_Me(f_0)" />
                <p>とくに、<InlineMath math="\mathrm{Ric}^M \ge 0" /> のときは、<InlineMath math="\displaystyle \max_Me(f_t)" /> は、<InlineMath math="t" /> について非増加である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 4.3-1 で、<InlineMath math="-|\nabla df|^2 \le 0" />、<InlineMath math="K^N \le 0" /> より最後の項は <InlineMath math="\le 0" /> で、リッチ曲率の項は、<InlineMath math="\mathrm{Ric}^M \ge -\kappa g" /> から、<InlineMath math="\displaystyle -\sum_a\langle df(\mathrm{Ric}^M(e_a)), df(e_a)\rangle \le \kappa|df|^2 = 2\kappa e" /> である。したがって、<InlineMath math="(\partial_t - \Delta)e \le 2\kappa e" /> で、<InlineMath math="\tilde{e} = e^{-2\kappa t}e" /> は <InlineMath math="(\partial_t - \Delta)\tilde{e} \le 0" /> を満たす。放物型の最大値原理により、<InlineMath math="\max\tilde{e}" /> は <InlineMath math="t" /> について非増加で、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周の熱流で、評価の様子を確かめます。</p>

            <ContentBox type="example" title="Example 4.3-3 (円周の熱流の勾配評価)">
                <p><InlineMath math="M = S^1" />（<InlineMath math="\mathrm{Ric} = 0" />、<InlineMath math="\kappa = 0" />）、<InlineMath math="N = S^1" />（<InlineMath math="K = 0" />）の熱流 <InlineMath math="f_t = \theta + 0.5\,e^{-t}\sin\theta" />（<InlineMath math="k = 1" />、<InlineMath math="\varepsilon = 0.5" />）では、<InlineMath math="e(f_t) = \tfrac12(1 + 0.5\,e^{-t}\cos\theta)^2" /> で、最大値は、<InlineMath math="\theta = 0" /> で <InlineMath math="\tfrac12(1 + 0.5e^{-t})^2" /> である。<InlineMath math="t = 0" /> で <InlineMath math="1.125" />、<InlineMath math="t = 1" /> で <InlineMath math="0.7009" />、<InlineMath math="t = 2" /> で <InlineMath math="0.5700" /> と、単調に減少し、Corollary 4.3-1 の評価 <InlineMath math="\max e(f_t) \le \max e(f_0) = 1.125" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">目標が平坦な場合に、球面から平坦なトーラスへの熱流を具体的に計算してみましょう。</p>

            <ContentBox type="example" title="Example 4.3-4 (球面から平坦なトーラスへの熱流)">
                <p><InlineMath math="M = S^2" />（<InlineMath math="\mathrm{Ric} = g" />、<InlineMath math="\kappa = 0" />）、<InlineMath math="N = \mathbb{R}^2/\Lambda" />（平坦、<InlineMath math="K = 0" />）で、初期値を <InlineMath math="f_0 = (z, 0)" />（<InlineMath math="z" /> は高さ関数）とする（<InlineMath math="S^2" /> は単連結なので、<InlineMath math="\mathbb{R}^2" /> へ持ち上がる）。熱流は成分ごとの熱方程式で、<InlineMath math="z" /> は固有値 <InlineMath math="2" /> の固有関数なので、<InlineMath math="f_t = (e^{-2t}z, 0)" /> である。エネルギーは <InlineMath math="E(f_t) = \dfrac{1}{2}e^{-4t}\displaystyle\int|\nabla z|^2 = \dfrac{4\pi}{3}e^{-4t}" /> で、<InlineMath math="E(0) = 4.189" />、<InlineMath math="E(1) = 0.0767" /> と減る。<InlineMath math="\dfrac{dE}{dt} = -\dfrac{16\pi}{3}e^{-4t}" /> で、<InlineMath math="\displaystyle\int|\tau|^2 = \int(2e^{-2t}z)^2 = 4e^{-4t}\cdot\dfrac{4\pi}{3} = \dfrac{16\pi}{3}e^{-4t}" /> である。熱流は、定数写像 <InlineMath math="0" /> に、指数的に収束する（Example 4.2-5 の結果と一致）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">イールズ＝サンプソンの存在定理</h2>

            <p className="leading-relaxed">以上の準備から、調和写像の存在を示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (イールズ＝サンプソンの存在定理)">
                <p><InlineMath math="M" />、<InlineMath math="N" /> を閉じたリーマン多様体とし、<InlineMath math="N" /> の断面曲率が <InlineMath math="K^N \le 0" /> とする。このとき、任意の滑らかな写像 <InlineMath math="f_0: M \to N" /> は、調和写像にホモトピックである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="f_0" /> から調和写像熱流 <InlineMath math="f_t" /> を考える。</p>
                <p>(ステップ 1: 長時間存在) Corollary 4.3-1 により、有限の時間 <InlineMath math="[0, T]" /> では、<InlineMath math="e(f_t)" /> は有界である。Theorem 4.3-1 の延長の判定条件から、解は <InlineMath math="[0, \infty)" /> で存在する。</p>
                <p>(ステップ 2: 一様な評価) 時間について一様な評価を得る。Lemma 4.3-1 から、<InlineMath math="(\partial_t - \Delta)e \le 2\kappa e" /> で、これは線形の放物型の不等式なので、放物型の平均値不等式（モーザーの反復法）により、<InlineMath math="\displaystyle e(x, t) \le C\displaystyle\int_{t-1}^t\int_Me\,\mathrm{vol}_g\,ds = C\int_{t-1}^tE(f_s)\,ds \le C\,E(f_0)" /> である（<InlineMath math="t \ge 1" />、<InlineMath math="C" /> は <InlineMath math="M, \kappa" /> だけで決まる）。ここで、Proposition 4.3-1 によって、<InlineMath math="E(f_s) \le E(f_0)" /> を使った。したがって、<InlineMath math="\displaystyle \sup_{M \times [1, \infty)}e < \infty" /> である。放物型の評価（シャウダー評価）で、すべての高階微分が、時間によらず有界になる。</p>
                <p>(ステップ 3: 収束) Proposition 4.3-1 から、<InlineMath math="\displaystyle\int_0^\infty\int_M|\tau(f_t)|^2\,dt \le E(f_0) < \infty" /> なので、<InlineMath math="\displaystyle\int_M|\tau(f_{t_j})|^2 \to 0" /> となる数列 <InlineMath math="t_j \to \infty" /> がある。ステップ 2 の一様評価とアスコリ＝アルツェラの定理により、部分列が、滑らかな写像 <InlineMath math="f_\infty" /> に収束し、<InlineMath math="\tau(f_\infty) = 0" /> である。各 <InlineMath math="f_t" /> は <InlineMath math="f_0" /> とホモトピックで、収束は <InlineMath math="C^\infty" /> なので、<InlineMath math="f_\infty" /> も <InlineMath math="f_0" /> にホモトピックである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面から球面への恒等写像に定理を適用して、結果を確認します。</p>

            <ContentBox type="example" title="Example 4.3-5 (存在定理の適用範囲)">
                <p><InlineMath math="M = N = T^2" />（平坦、<InlineMath math="K^N = 0" />）の恒等写像は、すでに調和（等長写像）で、熱流は定常である。<InlineMath math="M = S^1" />、<InlineMath math="N" /> を、種数 <InlineMath math="2" /> の閉じた双曲曲面（<InlineMath math="K = -1" />）とすると、任意のホモトピー類（閉じた曲線の自由ホモトピー類）に、閉じた測地線が存在する（Theorem 4.3-2 の特別な場合）。<InlineMath math="K^N \le 0" /> の仮定は、<InlineMath math="N" /> が球面のとき、一般には成り立たないので、存在定理は直ちには使えない。たとえば、トーラス <InlineMath math="T^2" /> から <InlineMath math="S^2" /> への次数 <InlineMath math="1" /> の写像のホモトピー類には、調和写像は存在しない（イールズ＝ウッド、1976）。</p>
            </ContentBox>

            <p className="leading-relaxed">曲率の条件は、証明の全体で重要な役割を果たします。</p>

            <ContentBox type="remark" title="熱流の特異点と一意性">
                <p>目標の曲率に条件がないときは、熱流は、有限時間で特異点をもちえます（チャン＝ディン＝イェ、1992）。2 次元の定義域では、ストゥルーヴェ（1985）が、有限個の時刻を除いて、熱流が弱い意味で存在し、特異点の近くで、球面（バブル）が分離することを示しました。この現象は、次の節の 2 次元の調和写像の議論と、5 章のヤマベ問題の臨界性に通じます。</p>
                <p><InlineMath math="K^N \le 0" /> では、ハートマンの一意性（§4.2 備考）により、収束は部分列でなく全体で成り立ちます。また、<InlineMath math="K^N < 0" /> のとき、像が閉じた測地線に含まれない調和写像は、そのホモトピー類で一意です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、調和写像熱流という解析的な道具で、断面曲率が非正の目標への調和写像を構成しました。次の節では、定義域が 2 次元の場合に、調和写像が複素解析と結びつくことを見ます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>調和写像熱流 <InlineMath math="\partial_tf = \tau(f)" /> は、エネルギーの勾配流で、<InlineMath math="\frac{d}{dt}E = -\int|\tau|^2" /> である。</li>
                    <li>エネルギー密度は、<InlineMath math="(\partial_t - \Delta)e \le 2\kappa e" />（<InlineMath math="K^N \le 0" />、<InlineMath math="\mathrm{Ric}^M \ge -\kappa g" />）を満たし、有界に保たれる。</li>
                    <li>イールズ＝サンプソンの存在定理: <InlineMath math="K^N \le 0" /> なら、任意の写像は調和写像にホモトピックである。</li>
                    <li>目標が円周や平坦な場合には、熱流の解を具体的に求められる（<InlineMath math="S^1" /> で <InlineMath math="f_t = k\theta + \varepsilon e^{-t}\sin\theta" />）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
