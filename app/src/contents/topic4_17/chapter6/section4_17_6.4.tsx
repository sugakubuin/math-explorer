import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41720 } from '../figures/Figures';

export default function BirthDeathProcesses() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">連続時間の連鎖の中でも、隣の状態にしか移らないものは、特に扱いやすく、応用も多いです。生物の個体数は出生で1増え、死亡で1減ります。待ち行列の客の数も同じです。これが出生死滅過程です。</p>

            <p className="leading-relaxed">移動が隣に限られると、定常分布は連立方程式を解くまでもなく、比を掛けていくだけで求まります。電話交換機の回線がふさがる確率を与えるアーランの公式は、その代表的な成果です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">前進方程式と後退方程式</h2>

            <p className="leading-relaxed">状態は非負整数とします。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (出生死滅過程)">
                <p>非負整数上で、<InlineMath math="q(n, n+1) = \lambda_n" />（出生率）、<InlineMath math="q(n, n-1) = \mu_n" />（死亡率、<InlineMath math="n \geq 1" />）とし、他の非対角成分が <InlineMath math="0" /> の連続時間マルコフ連鎖を<b>出生死滅過程</b>（birth-death process）という。速さは有界とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (1台の機械と修理)">
                <p><InlineMath math="\lambda_0 = a" />、<InlineMath math="\mu_1 = b" /> で、状態が <InlineMath math="0, 1" /> だけのとき、2状態の故障と修理の模型になる。</p>
            </ContentBox>

            <p className="leading-relaxed">前節の方程式は、この場合には、隣どうしを結ぶ差分と微分の方程式になります。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (状態確率の微分方程式)">
                <p>時刻 <InlineMath math="t" /> に状態 <InlineMath math="n" /> にいる確率を <InlineMath math="p_n(t)" /> とすると、次が成り立つ（<InlineMath math="\lambda_{-1} = \mu_0 = 0" /> とする）。</p>
                <BlockMath math="\begin{aligned} p_n'(t) &= \lambda_{n-1} p_{n-1}(t) + \mu_{n+1} p_{n+1}(t) \\ &\quad - (\lambda_n + \mu_n) p_n(t) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>初期分布を左から掛けると <InlineMath math="p' = p Q" /> である。<InlineMath math="Q" /> の第 <InlineMath math="n" /> 列の <InlineMath math="0" /> でない成分は、<InlineMath math="n-1" />、<InlineMath math="n" />、<InlineMath math="n+1" /> の行だけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右辺は、状態 <InlineMath math="n" /> に入る流れから、出る流れを引いたものです。定常状態を考える前に、時間変化が解ける例を見ます。</p>

            <ContentBox type="example" title="Example 6.4-2 (出生だけの場合)">
                <p><InlineMath math="\lambda_n = \lambda" />、<InlineMath math="\mu_n = 0" /> では <InlineMath math="p_n' = \lambda (p_{n-1} - p_n)" /> で、解はポアソン分布 <InlineMath math="p_n(t) = e^{-\lambda t} (\lambda t)^n / n!" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常分布</h2>

            <p className="leading-relaxed">定常状態では、各状態の確率が変化しません。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (出生死滅過程の定常分布)">
                <p>すべての <InlineMath math="\lambda_n" />（状態の上端を除く）と <InlineMath math="\mu_n" />（<InlineMath math="n \geq 1" />）が正とする。定常分布があるのは次の和が有限のときに限る。</p>
                <BlockMath math="\sum_{n} \frac{\lambda_0 \cdots \lambda_{n-1}}{\mu_1 \cdots \mu_n}" />
                <p className="mt-2">このとき <InlineMath math="\pi_n" /> は和の第 <InlineMath math="n" /> 項に比例する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi Q = 0" /> の第 <InlineMath math="0" /> 成分は <InlineMath math="\mu_1 \pi_1 = \lambda_0 \pi_0" /> である。第 <InlineMath math="n" /> 成分の式に <InlineMath math="\lambda_{n-1} \pi_{n-1} = \mu_n \pi_n" /> を使うと <InlineMath math="\lambda_n \pi_n = \mu_{n+1} \pi_{n+1}" /> が帰納的に得られる。よって <InlineMath math="\pi_n" /> は和の項の定数倍で、総和が <InlineMath math="1" /> になる定数があるのは和が有限のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>出生死滅過程の状態の図。定常状態では、隣り合う状態の間の右向きと左向きの流れが等しい。</>}>
                <Fig41720 />
            </Figure>

            <p className="leading-relaxed">等式 <InlineMath math="\lambda_n \pi_n = \mu_{n+1} \pi_{n+1}" /> は詳細つり合いです。出生死滅過程は、定常状態で可逆なのです。回線の問題に適用します。</p>

            <ContentBox type="example" title="Example 6.4-3 (アーランの損失系)">
                <p>回線が <InlineMath math="c" /> 本で、呼が強度 <InlineMath math="\lambda" /> で到着し、通話時間が指数分布（強度 <InlineMath math="\mu" />）、ふさがっていれば呼は失われるとする。<InlineMath math="a = \lambda/\mu" /> とすると <InlineMath math="\pi_n" /> は <InlineMath math="a^n/n!" /> に比例する。</p>
            </ContentBox>

            <p className="leading-relaxed">すべての回線がふさがる確率は、次の式になります。これをアーランのB公式といいます。</p>

            <BlockMath math="B = \frac{a^c / c!}{\sum_{n=0}^{c} a^n / n!}" />

            <ContentBox type="example" title="Example 6.4-4 (回線が5本の場合)">
                <p><InlineMath math="a = 3" />、<InlineMath math="c = 5" /> では、<InlineMath math="a^n/n!" /> は <InlineMath math="1, 3, 4.5, 4.5, 3.375, 2.025" /> で、和は <InlineMath math="18.4" /> である。<InlineMath math="B = 2.025/18.4 \approx 0.11" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">必要な回線の数を、許容できる損失率から逆算できます。通信網の設計の基本となる計算です。</p>

            <ContentBox type="remark" title="アーランの研究">
                <p>デンマークの技術者アーランは、1917年に電話交換の混雑を研究し、この公式を発表しました。これが待ち行列理論の出発点とされています。損失系の公式は、通話時間が指数分布でなくても、平均が同じなら成り立つことが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">出生死滅過程の定常分布の公式は、率を選ぶだけで多くの模型に使えます。死亡率が状態の数に比例すれば個体が独立に死ぬ模型になり、ある値で頭打ちにすれば窓口の数が有限の待ち行列になります。上限を設ければ、客が諦めて帰る系になります。次の節では、窓口が1つで列の長さに上限がない、最も基本的な待ち行列を詳しく調べます。そこでは、定常分布に加えて、客の待ち時間の分布まで求めます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>出生死滅過程は、隣の状態にだけ移る連続時間の連鎖である。</li>
                    <li>定常分布は、率の比の積で与えられ、和が有限のときに存在する。</li>
                    <li>アーランのB公式は、回線がすべてふさがる確率を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
