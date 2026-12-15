import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41718 } from '../figures/Figures';

export default function PoissonProcess() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">店に客が来る、放射性の原子が崩壊する、ウェブサーバに要求が届く。このような出来事は、決まった間隔ではなく、ばらばらの時刻に起こります。これまでの章では時間を1刻みずつ進めましたが、ここからは時間が連続的に流れる過程を扱います。</p>

            <p className="leading-relaxed">出来事の回数を数える過程の中で、最も基本的なものがポアソン過程です。互いに重ならない時間帯の出来事が独立で、回数が時間の長さだけに依存するという、自然な仮定から定まります。この過程は、後の節で扱う連続時間の連鎖や待ち行列の時計の役割を果たします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と到着間隔</h2>

            <p className="leading-relaxed">数える対象を定式化します。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (ポアソン過程)">
                <p>非負整数値の確率変数の族 <InlineMath math="(N(t))_{t \geq 0}" /> が、<InlineMath math="N(0) = 0" />、右連続で大きさ <InlineMath math="1" /> の跳びで増加し、互いに重ならない区間の増分が独立で</p>
                <BlockMath math="N(t+s) - N(s) \sim \mathrm{Po}(\lambda t)" />
                <p className="mt-2">を満たすとき、<b>強度</b>（rate）<InlineMath math="\lambda > 0" /> の<b>ポアソン過程</b>（Poisson process）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (電話の着信)">
                <p>1時間に平均 <InlineMath math="3" /> 回の着信が強度 <InlineMath math="3" /> のポアソン過程なら、30分間に着信がない確率は <InlineMath math="e^{-1.5} \approx 0.22" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義を満たす過程が存在することは、指数分布の独立な間隔を積み重ねる構成で分かります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (指数分布による構成)">
                <p><InlineMath math="\tau_1, \tau_2, \ldots" /> を強度 <InlineMath math="\lambda" /> の指数分布に従う独立な確率変数列とし、<InlineMath math="S_n = \tau_1 + \cdots + \tau_n" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="N(t) = \#\lbrace n \geq 1 \mid S_n \leq t \rbrace" /> はポアソン過程である。</p>
                <p className="mt-2">(2) 逆に、ポアソン過程の到着の間隔は、独立で指数分布に従う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 大数の法則より <InlineMath math="S_n \to \infty" /> なので <InlineMath math="N(t)" /> は有限である。<InlineMath math="0 = t_0 < t_1 < \cdots < t_m" /> と <InlineMath math="k_1, \ldots, k_m" /> をとり、<InlineMath math="\displaystyle K = \sum k_i" />、<InlineMath math="\Delta_i = t_i - t_{i-1}" /> とする。<InlineMath math="(S_1, \ldots, S_{K+1})" /> の密度は、<InlineMath math="0 < s_1 < \cdots < s_{K+1}" /> 上の <InlineMath math="\lambda^{K+1} e^{-\lambda s_{K+1}}" /> である。増分が <InlineMath math="k_i" /> となる条件は、区間 <InlineMath math="(t_{i-1}, t_i]" /> に <InlineMath math="k_i" /> 個が入り、<InlineMath math="s_{K+1} > t_m" /> となることである。順序つきの点の領域の体積は <InlineMath math="\Delta_i^{k_i}/k_i!" /> の積なので</p>
                <BlockMath math="\prod_{i=1}^{m} e^{-\lambda \Delta_i} \frac{(\lambda \Delta_i)^{k_i}}{k_i!}" />
                <p className="mt-2">が確率になる。</p>
                <p className="mt-2">(2) 右連続な経路の法則は、有限次元分布で定まる。到着時刻は経路の可測な関数だから、(1) の過程と同じ法則をもち、間隔は独立な指数分布に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指数分布の無記憶性が、この構成の背後にあります。どの時点でも、次の到着までの残り時間は、改めて指数分布に従うのです。</p>

            <ContentBox type="example" title="Example 6.1-2 (3回目の到着時刻)">
                <p><InlineMath math="S_3" /> はガンマ分布に従う。<InlineMath math="\mathbb{P}(S_3 > t) = \mathbb{P}(N(t) \leq 2)" /> で、<InlineMath math="\lambda = 1" />、<InlineMath math="t = 2" /> では <InlineMath math="5 e^{-2} \approx 0.68" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重ね合わせと間引き</h2>

            <p className="leading-relaxed">ポアソン過程は、合併と分割の操作で閉じています。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (重ね合わせ)">
                <p>強度 <InlineMath math="\lambda_1, \lambda_2" /> の独立なポアソン過程 <InlineMath math="N_1, N_2" /> の和 <InlineMath math="N_1 + N_2" /> は、強度 <InlineMath math="\lambda_1 + \lambda_2" /> のポアソン過程である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>増分の独立性は明らかである。独立なポアソン変数の和は、パラメータの和のポアソン分布に従う（3-7 確率論I の Proposition 4.3-1）。到着時刻は連続分布に従うので、確率1で2つの過程の到着は重ならず、跳びの大きさは <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆に、1つの過程を確率的に分けることもできます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-3 (間引き)">
                <p>強度 <InlineMath math="\lambda" /> のポアソン過程の各到着を、独立に確率 <InlineMath math="p" /> で種類1、確率 <InlineMath math="1-p" /> で種類2に分ける。種類ごとの計数は、強度 <InlineMath math="\lambda p" /> と <InlineMath math="\lambda (1-p)" /> の独立なポアソン過程である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>重ならない区間で、種類ごとの個数が <InlineMath math="a_i, b_i" /> となる確率を求める。総数が <InlineMath math="a_i + b_i" /> となる確率に、二項分布の確率を掛けると</p>
                <BlockMath math="\prod_i e^{-\lambda \Delta_i} (\lambda \Delta_i)^{a_i + b_i} \frac{p^{a_i} (1-p)^{b_i}}{a_i! \, b_i!}" />
                <p className="mt-2">となる。これは <InlineMath math="a_i" /> だけの因子と <InlineMath math="b_i" /> だけの因子の積で、それぞれポアソン分布の確率である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">間引きの結果が独立になるのは、意外な性質です。総数が決まっていれば明らかに依存しますが、総数がポアソン分布に従うので、依存が消えるのです。</p>

            <ContentBox type="example" title="Example 6.1-3 (客の男女)">
                <p>1時間に平均 <InlineMath math="10" /> 人が来る店で、各客が独立に確率 <InlineMath math="0.4" /> で会員なら、会員と非会員の来店は、強度 <InlineMath math="4" /> と <InlineMath math="6" /> の独立なポアソン過程になる。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>ポアソン過程の経路と間引き。上の到着を2種類に振り分けると、下の2本の独立な過程になる。</>}>
                <Fig41718 />
            </Figure>

            <p className="leading-relaxed">重ね合わせと間引きは、第6章の残りで何度も使います。特に間引きは、連続時間の連鎖の保持時間を導くときに本質的な役割を果たします。</p>

            <ContentBox type="remark" title="ポアソン点過程">
                <p>ポアソン過程の到着時刻の集まりは、直線上の無作為な点の配置です。この考えは平面や空間にも広げられ、携帯電話の基地局の配置や星の分布の模型に使われます。重ね合わせと間引きの性質は、その場合も成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">ポアソン過程は、多数のまれな出来事が独立に起こる状況の極限としても現れます。多くの利用者が、それぞれ小さい確率で電話をかけると、全体の呼の数はポアソン分布に近づきます。3-7 確率論I の Theorem 2.3-1 の少数の法則が、その時間版の根拠です。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ポアソン過程は、独立な増分がポアソン分布に従う計数過程である。</li>
                    <li>到着の間隔は、独立な指数分布に従う（Theorem 6.1-1）。</li>
                    <li>独立な過程の和も、無作為な振り分けの結果も、ポアソン過程である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
