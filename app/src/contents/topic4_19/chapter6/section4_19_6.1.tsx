import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41922 } from '../figures/Figures';

export default function OptimalStopping() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">中古品の買い手が順に現れるとき、どの提示額で売るべきでしょうか。権利をいつ行使すれば、受取額の平均が最も大きくなるでしょうか。このように、観測しながら「今やめるか、続けるか」を決める問題を、最適停止問題といいます。</p>

            <p className="leading-relaxed">将来の結果は分からないので、選べる時刻は停止時刻に限られます。解き方の基本は、最後の時刻から順にさかのぼることです。各時刻で、今受け取る値と、続けた場合の期待値を比べます。この考えをマルチンゲールの言葉で表したものが、スネル包絡です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">価値と包絡</h2>

            <p className="leading-relaxed">時刻は <InlineMath math="0, 1, \ldots, N" /> とし、時刻 <InlineMath math="n" /> でやめると可積分な <InlineMath math="\mathcal{F}_n" /> 可測変数 <InlineMath math="Z_n" /> を受け取るとします。目標は、停止時刻 <InlineMath math="\tau \leq N" /> の中で <InlineMath math="E Z_\tau" /> を最大にすることです。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (スネル包絡)">
                <p><InlineMath math="U_N = Z_N" /> とし、<InlineMath math="n < N" /> では次で定める。</p>
                <BlockMath math="U_n = \max(Z_n, E[U_{n+1} \mid \mathcal{F}_n])" />
                <p className="mt-2">この過程 <InlineMath math="U" /> を <InlineMath math="Z" /> の<b>スネル包絡</b>（Snell envelope）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (サイコロを3回まで振る)">
                <p>出た目で打ち切るか、振り直すかを選べる。3回目の価値は <InlineMath math="3.5" /> である。2回目は目が <InlineMath math="4" /> 以上なら止めるのがよく、価値は <InlineMath math="(4+5+6)/6 + 3.5/2 = 4.25" /> である。1回目は <InlineMath math="5" /> 以上なら止め、価値は <InlineMath math="(5+6)/6 + 4.25 \cdot 4/6 = 14/3" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>残り回数ごとの価値。残りが多いほど価値が高く、止めるための基準の目も高くなる。</>}>
                <Fig41922 />
            </Figure>

            <ContentBox type="theorem" title="Theorem 6.1-1 (最適停止時刻)">
                <p><InlineMath math="U" /> は <InlineMath math="Z" /> 以上の優マルチンゲールの中で最小のものである。<InlineMath math="\tau^* = \min \{ n : U_n = Z_n \}" /> は停止時刻で、次が成り立つ。</p>
                <BlockMath math="E[Z_{\tau^*}] = E[U_0] = \sup_{\tau} E[Z_\tau]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義より <InlineMath math="U_n \geq Z_n" /> かつ <InlineMath math="U_n \geq E[U_{n+1} \mid \mathcal{F}_n]" /> である。<InlineMath math="V \geq Z" /> が優マルチンゲールならば、<InlineMath math="V_N \geq U_N" /> から後ろ向きの帰納法で <InlineMath math="V_n \geq U_n" /> となる。</p>
                <p className="mt-2"><InlineMath math="n < \tau^*" /> では <InlineMath math="U_n > Z_n" /> だから <InlineMath math="U_n = E[U_{n+1} \mid \mathcal{F}_n]" /> である。したがって停止した過程 <InlineMath math="U_{\min(n, \tau^*)}" /> はマルチンゲールで、<InlineMath math="E U_0 = E U_{\tau^*} = E Z_{\tau^*}" /> となる。一般の <InlineMath math="\tau" /> では、任意抽出定理より <InlineMath math="E Z_\tau \leq E U_\tau \leq E U_0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最適な規則は単純です。価値と今の受取額が一致した最初の時刻、つまり「続けても得にならない」と分かった時点でやめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ的な場合</h2>

            <p className="leading-relaxed">受取額がマルコフ過程の現在の値で決まるときは、価値も現在の値の関数になります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (価値関数の漸化式)">
                <p><InlineMath math="X" /> を推移作用素 <InlineMath math="P" /> のマルコフ連鎖、<InlineMath math="Z_n = g_n(X_n)" /> とする。<InlineMath math="v_N = g_N" />、<InlineMath math="v_n = \max(g_n, P v_{n+1})" /> と定めると、<InlineMath math="U_n = v_n(X_n)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U_{n+1} = v_{n+1}(X_{n+1})" /> ならば、マルコフ性より <InlineMath math="E[U_{n+1} \mid \mathcal{F}_n] = (P v_{n+1})(X_n)" /> である。定義の式に代入する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">漸化式を、金融の簡単な例で実行してみます。</p>

            <ContentBox type="example" title="Example 6.1-2 (途中で行使できる売る権利)">
                <p>株価は <InlineMath math="4" /> から毎期2倍か半分になり、金利は <InlineMath math="25\%" />、価格づけの確率は <InlineMath math="1/2" /> ずつとする。価格 <InlineMath math="5" /> で売る権利の時刻 <InlineMath math="2" /> の価値は、株価 <InlineMath math="16, 4, 1" /> で <InlineMath math="0, 1, 4" /> である。時刻 <InlineMath math="1" /> では、株価 <InlineMath math="8" /> で <InlineMath math="0.4" />、株価 <InlineMath math="2" /> では行使の <InlineMath math="3" /> が継続の <InlineMath math="2" /> を上回る。時刻 <InlineMath math="0" /> の価値は <InlineMath math="0.8 \cdot (0.4 + 3)/2 = 1.36" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では、株価が下がったら満期を待たずに行使するのが最適です。</p>

            <ContentBox type="remark" title="秘書問題">
                <p><InlineMath math="n" /> 人を順に面接し、最もよい1人を選ぶ確率を最大にする問題では、最初の約 <InlineMath math="n/e" /> 人は見送り、その後で最初に現れる暫定1位を選ぶのが最適です。成功確率は約 <InlineMath math="0.37" /> になります。これも同じ後ろ向きの計算で導けます。</p>
            </ContentBox>

            <p className="leading-relaxed">ここでは有限期間を扱いました。期間が無限の場合も、価値が満たす等式は同じ形になります。</p>

            <p className="leading-relaxed">最適停止の考え方は、統計の逐次検定、金融の早期行使、経営の投資時期の決定など、広い範囲に現れます。どの場合も、続けることの価値を正しく見積もることが要点です。後ろ向きの計算は、状態の数が有限ならば計算機でそのまま実行できます。</p>

            <p className="leading-relaxed">次の節では、やめる時刻だけでなく、過程の動かし方も選ぶ問題を扱います。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スネル包絡は、今の受取額と継続の期待値の大きいほうを後ろから定める。</li>
                    <li>包絡は、受取額以上の最小の優マルチンゲールである。</li>
                    <li>包絡と受取額が初めて一致する時刻が、最適停止時刻である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
