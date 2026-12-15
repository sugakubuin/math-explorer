import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MarkovSemigroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">マルコフ過程では、将来の平均値が現在の位置の関数になります。「時間 <InlineMath math="t" /> だけ先の値の期待値を、出発点の関数として与える」という対応は、関数を関数にうつす線形作用素です。時間を2回続けて進めることは、作用素の合成に当たります。</p>

            <p className="leading-relaxed">こうして確率過程の問題は、関数解析の強連続半群の問題に翻訳できます。半群の短い時間の変化率である生成作用素が分かれば、過程全体が定まります。この節では、この対応を整えます。状態空間は実数直線とし、<InlineMath math="C_0" /> は無限遠で <InlineMath math="0" /> に収束する連続関数の空間に最大値ノルムを入れたものとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">推移半群</h2>

            <p className="leading-relaxed">出発点 <InlineMath math="x" /> から時間 <InlineMath math="t" /> の後の位置の分布を <InlineMath math="P_t(x, \cdot)" /> とします。途中の時刻を経由して考えると、整合性の条件が現れます。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (推移半群)">
                <p>各 <InlineMath math="t \geq 0" /> に対する推移確率 <InlineMath math="P_t(x, A)" /> が次のチャップマン・コルモゴロフの等式を満たすとする。</p>
                <BlockMath math="P_{t+s}(x, A) = \int P_s(y, A) \, P_t(x, dy)" />
                <p className="mt-2">有界可測関数 <InlineMath math="f" /> に <InlineMath math="\displaystyle (P_t f)(x) = \int f(y) P_t(x, dy)" /> を対応させる作用素の族を<b>推移半群</b>という。<InlineMath math="E[f(X_{t+s}) \mid \mathcal{F}_s] = (P_t f)(X_s)" /> が成り立つとき、<InlineMath math="X" /> はこの半群をもつマルコフ過程である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (熱半群)">
                <p>ブラウン運動では <InlineMath math="(P_t f)(x) = E f(x + B_t)" /> で、<InlineMath math="P_t(x, \cdot)" /> は平均 <InlineMath math="x" />、分散 <InlineMath math="t" /> の正規分布である。独立な正規変数の和の性質から、<InlineMath math="P_{t+s} = P_t P_s" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">等式 <InlineMath math="P_{t+s} = P_t P_s" /> は半群の性質そのものです。関数解析の理論を適用するには、連続性が必要です。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (フェラー半群)">
                <p>推移半群が、<InlineMath math="P_t C_0 \subset C_0" /> を満たし、各 <InlineMath math="f \in C_0" /> について <InlineMath math="t \to 0" /> で <InlineMath math="\| P_t f - f \| \to 0" /> となるとき、<b>フェラー半群</b>（Feller semigroup）といい、対応する過程を<b>フェラー過程</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (ブラウン運動のフェラー性)">
                <p><InlineMath math="f \in C_0" /> ならば、有界収束定理より <InlineMath math="E f(x + B_t)" /> は <InlineMath math="x" /> について連続で、<InlineMath math="|x| \to \infty" /> で <InlineMath math="0" /> に近づく。<InlineMath math="f" /> は一様連続だから、<InlineMath math="\| P_t f - f \|" /> は <InlineMath math="E \omega(|B_t|)" /> 以下で <InlineMath math="0" /> に収束する。ここで <InlineMath math="\omega" /> は <InlineMath math="f" /> の連続の度合いを表す有界な関数である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成作用素とディンキンの公式</h2>

            <p className="leading-relaxed">フェラー半群は <InlineMath math="C_0" /> 上の縮小強連続半群なので、関数解析の生成作用素が定義できます。<InlineMath math="f" /> が定義域に属するとは、<InlineMath math="(P_t f - f)/t" /> が <InlineMath math="t \to 0" /> で <InlineMath math="C_0" /> の中で収束することで、極限を <InlineMath math="L f" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (ブラウン運動の生成作用素)">
                <p><InlineMath math="f, f', f'' \in C_0" /> ならば、<InlineMath math="f" /> はブラウン運動の生成作用素の定義域に属し、<InlineMath math="L f = \frac{1}{2} f''" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>伊藤の公式の期待値をとると、次が得られる。</p>
                <BlockMath math="P_t f - f = \frac{1}{2} \int_0^t P_s f'' \, ds" />
                <p className="mt-2"><InlineMath math="\| P_s f'' - f'' \| \to 0" /> だから、両辺を <InlineMath math="t" /> で割った極限は <InlineMath math="f''/2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">生成作用素があると、任意の <InlineMath math="f" /> の値の変化を、ドリフトとマルチンゲールに分解できます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (ディンキンの公式)">
                <p><InlineMath math="X" /> を道が右連続なフェラー過程、<InlineMath math="f" /> を生成作用素 <InlineMath math="L" /> の定義域の元とする。次の過程はマルチンゲールである。</p>
                <BlockMath math="M_t = f(X_t) - f(X_0) - \int_0^t (L f)(X_s) \, ds" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s < t" /> とする。マルコフ性より <InlineMath math="E[M_t - M_s \mid \mathcal{F}_s]" /> は、<InlineMath math="y = X_s" />、<InlineMath math="u = t - s" /> として</p>
                <BlockMath math="(P_u f)(y) - f(y) - \int_0^u (P_v L f)(y) \, dv" />
                <p className="mt-2">に等しい。強連続半群の生成作用素の性質（4-1 関数解析 の Theorem 12.1-2）より、定義域の元では <InlineMath math="P_v f" /> の <InlineMath math="v" /> についての導関数は <InlineMath math="P_v L f" /> である。これを <InlineMath math="[0,u]" /> で積分すると、この式は <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式は、関数を上手に選ぶと、到達時刻の平均のような量を与えます。</p>

            <ContentBox type="example" title="Example 5.1-3 (到達時間の平均)">
                <p>ブラウン運動で <InlineMath math="f(x) = x^2" /> に相当する式 <InlineMath math="B_t^2 - t" /> はマルチンゲールで、区間 <InlineMath math="(-a, a)" /> からの脱出時刻 <InlineMath math="\tau" /> について <InlineMath math="E \tau = a^2" /> が得られる。<InlineMath math="f" /> を区間の外で修正すれば定義域に入る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡散過程の生成作用素</h2>

            <p className="leading-relaxed">確率微分方程式の解は、フェラー過程の重要な例です。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (拡散過程の生成作用素)">
                <p><InlineMath math="b, \sigma" /> を有界なリプシッツ連続関数とする。<InlineMath math="dX = b(X) \, dt + \sigma(X) \, dB" /> の解はフェラー過程で、コンパクトな台をもつ <InlineMath math="C^2" /> 級関数 <InlineMath math="f" /> について次が成り立つ。</p>
                <BlockMath math="L f = b f' + \frac{1}{2} \sigma^2 f''" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>時刻 <InlineMath math="s" /> 以降の解は、<InlineMath math="X_s" /> を初期値として、<InlineMath math="s" /> 以降の増分だけで作られる。これは <InlineMath math="\mathcal{F}_s" /> と独立なので、Lemma 1.4-1 よりマルコフ性が成り立つ。Proposition 4.6-1 より <InlineMath math="P_t f" /> は連続である。係数が有界なので、<InlineMath math="E|X_t^x - x|^2" /> は <InlineMath math="x" /> によらない定数の <InlineMath math="t" /> 倍以下である。これより <InlineMath math="P_t C_0 \subset C_0" /> と強連続性が従う。</p>
                <p className="mt-2">伊藤の公式より <InlineMath math="P_t f(x) - f(x)" /> は <InlineMath math="E [(Lf)(X_s^x)]" /> の <InlineMath math="[0,t]" /> 上の積分である。<InlineMath math="Lf" /> は一様連続なので、<InlineMath math="t" /> で割った値は <InlineMath math="x" /> について一様に <InlineMath math="Lf(x)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ドリフトは平均の変化の速さ、拡散係数の2乗は分散の増える速さを表します。</p>

            <ContentBox type="example" title="Example 5.1-4 (オルンシュタイン＝ウーレンベック過程)">
                <p>§4.7 の過程では <InlineMath math="L f = -\lambda x f' + \frac{\sigma^2}{2} f''" /> である。<InlineMath math="x" /> が大きいほど、原点へ戻す項が強くなる。</p>
            </ContentBox>

            <p className="leading-relaxed">係数が有界でない例ですが、<InlineMath math="f" /> の台がコンパクトならば、同じ式が成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェラー過程の強マルコフ性</h2>

            <p className="leading-relaxed">フェラー性は、連続時間の強マルコフ性を保証します。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (フェラー過程の強マルコフ性)">
                <p><InlineMath math="X" /> を道が右連続なフェラー過程、<InlineMath math="\tau" /> を確率 <InlineMath math="1" /> で有限な停止時刻とする。<InlineMath math="f \in C_0" /> と <InlineMath math="t \geq 0" /> について次が成り立つ。</p>
                <BlockMath math="E[f(X_{\tau + t}) \mid \mathcal{F}_{\tau +}] = (P_t f)(X_\tau)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>§3.3 と同じ <InlineMath math="\tau_n" /> をとる。<InlineMath math="\tau_n" /> の値ごとにマルコフ性を使うと、<InlineMath math="A \in \mathcal{F}_{\tau +}" /> について</p>
                <BlockMath math="E[1_A f(X_{\tau_n + t})] = E[1_A (P_t f)(X_{\tau_n})]" />
                <p className="mt-2">である。<InlineMath math="\tau_n" /> は右から <InlineMath math="\tau" /> に近づき、道は右連続で、<InlineMath math="f" /> と <InlineMath math="P_t f" /> は連続だから、極限がとれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでは過程から出発して作用素を調べました。向きを逆にすることもできます。</p>

            <ContentBox type="remark" title="半群による過程の構成">
                <p>逆に、条件を満たす作用素を与えると、ヒレ・吉田の定理で半群ができ、コルモゴロフの拡張定理でマルコフ過程が構成できます。解析の定理が、確率過程の存在定理になるのです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、同じ生成作用素を使って、分布の時間変化を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>推移半群は、将来の平均を出発点の関数として与える作用素の族である。</li>
                    <li>フェラー半群の生成作用素は、拡散過程では2階の微分作用素になる。</li>
                    <li>右連続なフェラー過程は、強マルコフ性をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
