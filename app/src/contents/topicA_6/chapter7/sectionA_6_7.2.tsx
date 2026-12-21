import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_2_1, Fig7_2_2 } from '../figures/Figures';

export default function ConvolutionalAndTurboCodes() {
    const th = 'border border-slate-300 dark:border-slate-600 px-4 py-1';
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの符号は、固定した長さのブロックごとに符号化する、ブロック符号でした。これに対し、畳み込み符号は、入力の列を、少しずつ読み込みながら、出力の列を連続的に作る符号です。携帯電話や衛星通信の初期の規格で使われ、復号にはビタビ（Viterbi）アルゴリズムが使われます。</p>

            <p className="leading-relaxed">1993 年に提案されたターボ符号は、2 つの畳み込み符号を、入力の並べ替え（インターリーバ）を挟んで結びつけた符号です。この節では、畳み込み符号とビタビ復号を定義し、次に、ターボ符号の構成と、線形性などの基本的な性質を調べます。シャノン限界に迫る性能の理由は、反復復号にあり、ここでは概略だけを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">畳み込み符号とビタビ復号</h2>

            <p className="leading-relaxed">畳み込み符号は、シフトレジスタの内容と、いまの入力から、出力を決めます。生成多項式を <InlineMath math="D" />（1 時刻の遅れ）の多項式で書くと、符号器の構造が一目で分かります。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (畳み込み符号 (7, 5))">
                <p>入力 <InlineMath math="u_1, u_2, \ldots \in \mathbb{F}_2" /> に対し、時刻 <InlineMath math="n" /> に 2 ビットを出力する、次の符号を<b>畳み込み符号 <InlineMath math="(7, 5)_8" /></b> という（<InlineMath math="u_0 = u_{-1} = 0" />）。</p>
                <BlockMath math="\bigl( u_n + u_{n-1} + u_{n-2},\ u_n + u_{n-2} \bigr)" />
                <p>生成多項式は、<InlineMath math="1 + D + D^2" />（2 進数 111、8 進数 7）と <InlineMath math="1 + D^2" />（101、8 進数 5）である。直前の 2 ビット <InlineMath math="(u_{n-1}, u_{n-2})" /> を<b>状態</b>といい、拘束長は 3 である。状態の遷移を時間軸に沿って並べた図を、<b>トレリス</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (符号化)">
                <p>入力 <InlineMath math="1, 0, 1, 1" /> に、状態を 0 に戻すための 2 ビットの 0 を加えた <InlineMath math="1, 0, 1, 1, 0, 0" /> を符号化する。各時刻の出力は、次のとおりである。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}>時刻 <InlineMath math="n" /></th>
                                <th className={th}>1</th>
                                <th className={th}>2</th>
                                <th className={th}>3</th>
                                <th className={th}>4</th>
                                <th className={th}>5</th>
                                <th className={th}>6</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={th}>入力 <InlineMath math="u_n" /></td>
                                <td className={th}>1</td><td className={th}>0</td><td className={th}>1</td><td className={th}>1</td><td className={th}>0</td><td className={th}>0</td>
                            </tr>
                            <tr>
                                <td className={th}>出力</td>
                                <td className={th}>11</td><td className={th}>10</td><td className={th}>00</td><td className={th}>01</td><td className={th}>01</td><td className={th}>11</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">たとえば <InlineMath math="n = 4" /> では、<InlineMath math="u_4 + u_3 + u_2 = 1 + 1 + 0 = 0" />、<InlineMath math="u_4 + u_2 = 1 + 0 = 1" /> で、出力は <InlineMath math="01" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>畳み込み符号 <InlineMath math="(7, 5)" /> のトレリス。入力 <InlineMath math="1, 0, 1, 1, 0, 0" /> がたどる経路（太線）と、各時刻の出力 <InlineMath math="11, 10, 00, 01, 01, 11" /> を示す（Example 7.2-1）。</>}>
                <Fig7_2_1 />
            </Figure>

            <p className="leading-relaxed">畳み込み符号の誤り訂正能力は、ブロック符号の最小距離にあたる、次の量で決まります。</p>

            <ContentBox type="definition" title="Definition 7.2-2 (自由距離)">
                <p>畳み込み符号の、零でない有限の重みをもつ符号語の重みの最小値を、<b>自由距離</b>といい、<InlineMath math="d_{\mathrm{free}}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 ((7, 5) 符号の自由距離)">
                <p>入力 <InlineMath math="1, 0, 0" /> の出力は、<InlineMath math="11, 10, 11" /> で、重みは <InlineMath math="2 + 1 + 2 = 5" /> である。長さ 8 までの、先頭が 1 の入力（末尾に 00 を加えたもの）をすべて計算機で調べると、重みの最小値は 5 であった。したがって、<InlineMath math="d_{\mathrm{free}} = 5" /> で、2 個の誤りまで訂正できる。</p>
            </ContentBox>

            <p className="leading-relaxed">二元対称通信路では、最尤復号は、受信語に最も近い（ハミング距離が最小の）符号語を探す問題です。符号語の候補は、入力の長さに対して指数的に多いですが、トレリスの構造を使うと、動的計画法で効率よく解けます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ビタビ復号)">
                <p>二元対称通信路で、長さ <InlineMath math="N" />、状態数 <InlineMath math="s" /> の畳み込み符号の最尤復号は、トレリスの、受信語とのハミング距離が最小の経路を探す問題で、時間 <InlineMath math="O(N s)" /> の動的計画法（ビタビ復号）で解ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二元対称通信路では、誤り確率が 1/2 未満であれば、最尤復号と最小ハミング距離の復号が一致する。経路のコストは、各辺の出力と受信した 2 ビットのハミング距離の和である。</p>
                <p className="mt-2">時刻 <InlineMath math="n" /> で状態 <InlineMath math="\sigma" /> に到達する経路のうち、コストが最小のもの（生き残り経路）は、時刻 <InlineMath math="n - 1" /> の各状態の生き残り経路に、1 辺を加えたもののうち、最小のものである。なぜなら、<InlineMath math="\sigma" /> に至る経路で、途中で別の状態を通る経路は、その状態の生き残り経路に置き換えても、コストが増えないからである。したがって、各時刻に <InlineMath math="s" /> 個の状態で、<InlineMath math="2s" /> 本の辺のコストを調べれば十分で、全体で <InlineMath math="O(Ns)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 7.2-1 の符号語に、2 ビットの誤りが入った受信語に、ビタビ復号を適用してみます。</p>

            <ContentBox type="example" title="Example 7.2-3 (ビタビ復号の実行)">
                <p>受信語を <InlineMath math="11, 00, 00, 01, 00, 11" /> とする（Example 7.2-1 の出力 <InlineMath math="11, 10, 00, 01, 01, 11" /> と、時刻 2 の 1 ビットと時刻 5 の 1 ビットが異なる）。状態を <InlineMath math="(u_{n-1} u_{n-2})" /> で書く。各時刻の、状態ごとの最小コストと、その生き残り経路の入力は、次のとおりである。時刻 5 と 6 は、入力が 0 に固定される。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}>時刻</th>
                                <th className={th}>状態 00</th>
                                <th className={th}>状態 01</th>
                                <th className={th}>状態 10</th>
                                <th className={th}>状態 11</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className={th}>1</td><td className={th}>2 (0)</td><td className={th}>―</td><td className={th}>0 (1)</td><td className={th}>―</td></tr>
                            <tr><td className={th}>2</td><td className={th}>2 (00)</td><td className={th}>1 (10)</td><td className={th}>4 (01)</td><td className={th}>1 (11)</td></tr>
                            <tr><td className={th}>3</td><td className={th}>2 (000)</td><td className={th}>2 (110)</td><td className={th}>1 (101)</td><td className={th}>2 (111)</td></tr>
                            <tr><td className={th}>4</td><td className={th}>3 (0000)</td><td className={th}>2 (1110)</td><td className={th}>3 (0001)</td><td className={th}>1 (1011)</td></tr>
                            <tr><td className={th}>5</td><td className={th}>3 (00000)</td><td className={th}>2 (10110)</td><td className={th}>―</td><td className={th}>―</td></tr>
                            <tr><td className={th}>6</td><td className={th}>2 (101100)</td><td className={th}>―</td><td className={th}>―</td><td className={th}>―</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">最終時刻に、状態 00 に到達する経路の最小コストは 2 で、入力 <InlineMath math="101100" /> が復号される。これは、送られた入力に一致し、2 個の誤りが訂正された。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ターボ符号</h2>

            <p className="leading-relaxed">ターボ符号の部品は、フィードバックをもつ畳み込み符号です。出力が、入力の過去全体に依存するので、重み 1 の入力に対する出力が、無限に続きます。これが、ターボ符号が良い性能をもつ鍵になります。</p>

            <ContentBox type="definition" title="Definition 7.2-3 (再帰的組織畳み込み符号)">
                <p>フィードバック多項式 <InlineMath math="1 + D + D^2" />、フィードフォワード多項式 <InlineMath math="1 + D^2" /> の<b>再帰的組織畳み込み符号</b>（RSC）は、入力 <InlineMath math="u_n" /> に対し、内部変数 <InlineMath math="w_n = u_n + w_{n-1} + w_{n-2}" /> を作り、次の組を出力する符号である（<InlineMath math="w_0 = w_{-1} = 0" />）。</p>
                <BlockMath math="\bigl( u_n,\ p_n \bigr), \qquad p_n = w_n + w_{n-2}" />
                <p>入力 <InlineMath math="u_n" /> はそのまま出力される（<b>組織的</b>）。<InlineMath math="p_n" /> を<b>パリティ</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-4 (重み 1 の入力に対するパリティ)">
                <p>入力 <InlineMath math="1, 0, 0, 0, \ldots" /> では、<InlineMath math="w_n" /> は <InlineMath math="1, 1, 0, 1, 1, 0, \ldots" /> で、周期 3 の列になる。パリティは、<InlineMath math="p_n = w_n + w_{n-2}" /> から、次のようになる。</p>
                <BlockMath math="p = 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, \ldots" />
                <p>第 4 項以降は、周期 3 の列 <InlineMath math="1, 1, 0" /> が、永遠に続く。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質を、状態の遷移の言葉で述べます。入力が 0 のとき、RSC の状態は、決まった規則で変化し、零の状態に戻りません。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (重み 1 の入力)">
                <p>RSC で、入力が 1 だけ 1 を含み、残りが 0 のとき、パリティの重みは、入力の長さとともに限りなく大きくなる。したがって、有限の重みの符号語を作る入力の重みは、2 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>入力が 0 のとき、内部変数は <InlineMath math="w_n = w_{n-1} + w_{n-2}" /> に従う。状態 <InlineMath math="(w_{n-1}, w_{n-2})" /> が <InlineMath math="(1, 0) \to (1, 1) \to (0, 1) \to (1, 0)" /> と周期 3 で巡り、零の状態 <InlineMath math="(0, 0)" /> には、決して戻らない。零でない状態に入ったあと、入力が 0 のままでは、零の状態に戻れないからである。</p>
                <p className="mt-2">1 つの 1 を入力した直後、状態は零でなくなり、そのあとは周期 3 で巡り続ける。この周期の各 3 時刻で、パリティの 1 が 2 個現れるので、パリティの重みは、時間とともに増え続ける。零の状態に戻るには、別の 1 を入力して状態を打ち消す必要があり、入力の重みは 2 以上になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ターボ符号は、情報列を 2 つの RSC に入れて、パリティを 2 組作ります。2 つ目の RSC には、情報列を並べ替えたものを入れます。並べ替えがあるので、一方で重みが小さいパリティを作る入力は、もう一方では、重みが大きいパリティを作ることが期待されます。</p>

            <ContentBox type="definition" title="Definition 7.2-4 (ターボ符号)">
                <p>情報列 <InlineMath math="u" />（長さ <InlineMath math="N" />）と、長さ <InlineMath math="N" /> の並べ替え（<b>インターリーバ</b>）<InlineMath math="\pi" /> に対し、次の 3 つを並べた語を、<b>ターボ符号</b>の符号語という。</p>
                <p>(1) 情報列 <InlineMath math="u" />。</p>
                <p>(2) <InlineMath math="u" /> を RSC に入れたパリティ <InlineMath math="p^{(1)}" />。</p>
                <p>(3) 並べ替えた情報列 <InlineMath math="\pi(u)" /> を、別の RSC に入れたパリティ <InlineMath math="p^{(2)}" />。</p>
                <p className="mt-2">符号語の長さは <InlineMath math="3N" /> で、符号化率は 1/3 である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-5 (N = 4 のターボ符号)">
                <p>情報列 <InlineMath math="u = (1, 0, 1, 1)" />、並べ替え <InlineMath math="\pi = (2, 4, 1, 3)" />（<InlineMath math="\pi(u) = (u_2, u_4, u_1, u_3)" />）とする。<InlineMath math="u" /> の内部変数は <InlineMath math="w = (1, 1, 1, 1)" /> で、パリティは <InlineMath math="p^{(1)} = (1, 1, 0, 0)" /> である。</p>
                <p className="mt-2"><InlineMath math="\pi(u) = (0, 1, 1, 1)" /> の内部変数は <InlineMath math="w = (0, 1, 0, 0)" /> で、パリティは <InlineMath math="p^{(2)} = (0, 1, 0, 1)" /> である。したがって、符号語は次のとおりである。</p>
                <BlockMath math="(u \mid p^{(1)} \mid p^{(2)}) = (1011 \mid 1100 \mid 0101)" />
            </ContentBox>

            <Figure label="Figure 7.2-2" caption={<>ターボ符号器。情報列 <InlineMath math="u" /> と、2 つの RSC のパリティ <InlineMath math="p^{(1)}, p^{(2)}" /> を並べて出力する。2 つ目の RSC には、インターリーバ <InlineMath math="\pi" /> で並べ替えた情報列を入れる（Example 7.2-5）。</>}>
                <Fig7_2_2 />
            </Figure>

            <p className="leading-relaxed">RSC もインターリーバも線形な操作なので、ターボ符号は線形符号です。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (ターボ符号は線形符号)">
                <p>ターボ符号の符号語全体は、<InlineMath math="\mathbb{F}_2^{3N}" /> の部分空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>RSC の出力 <InlineMath math="p_n = w_n + w_{n-2}" />、<InlineMath math="w_n = u_n + w_{n-1} + w_{n-2}" /> は、<InlineMath math="u" /> の各成分の線形結合なので、<InlineMath math="u \mapsto p" /> は <InlineMath math="\mathbb{F}_2" /> 線形写像である。インターリーバ <InlineMath math="\pi" /> は成分の並べ替えで、線形写像である。したがって、<InlineMath math="u \mapsto (u, p^{(1)}(u), p^{(2)}(\pi(u)))" /> は線形写像で、その像は部分空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-6 (和の符号語)">
                <p>Example 7.2-5 の <InlineMath math="u = (1, 0, 1, 1)" /> と、<InlineMath math="u' = (0, 1, 0, 1)" /> を考える。<InlineMath math="u'" /> に対して、<InlineMath math="p^{(1)}(u') = (0, 1, 1, 0)" />、<InlineMath math="\pi(u') = (1, 1, 0, 0)" />、<InlineMath math="p^{(2)} = (1, 0, 0, 1)" /> である。</p>
                <p className="mt-2">和 <InlineMath math="u + u' = (1, 1, 1, 0)" /> に対する符号語を直接計算すると、<InlineMath math="p^{(1)} = (1, 0, 1, 0)" />、<InlineMath math="\pi(u + u') = (1, 0, 1, 1)" /> のパリティ <InlineMath math="p^{(2)} = (1, 1, 0, 0)" /> である。これは、<InlineMath math="(1100) + (0110) = (1010)" /> と <InlineMath math="(0101) + (1001) = (1100)" /> に一致し、符号語の和になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="反復復号と性能">
                <p>ターボ符号の復号は、2 つの RSC のそれぞれに対する、軟判定の復号器が、信頼度（外部情報）を交換しながら、反復して行います。1 回ごとに、各ビットの信頼度が洗練され、数回から数十回の反復で、誤り率が下がります。</p>
                <p>この方法は、シャノン限界に近い性能を示しました。LDPC 符号と比べると、ターボ符号は、短い符号長で性能が良く、LDPC 符号は、長い符号長で、復号が並列化しやすいという特徴があります。3G と 4G の移動通信では、ターボ符号が使われました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、畳み込み符号とビタビ復号、およびターボ符号の構造を調べました。次の節では、代数曲線を使った符号の構成を調べます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>畳み込み符号 <InlineMath math="(7, 5)" /> の自由距離は 5 で、ビタビ復号は動的計画法で時間 <InlineMath math="O(Ns)" /> で最尤復号を行う（Theorem 7.2-1）。</li>
                    <li>RSC では、重み 1 の入力に対するパリティの重みが有限にならない（Proposition 7.2-1）。</li>
                    <li>ターボ符号は、2 つの RSC とインターリーバによる線形符号である（Proposition 7.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
