import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421p } from '../figures/Figures';

export default function CompactnessApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一階述語論理の完全性定理の大きな帰結がコンパクト性定理でした。理論のすべての有限部分がモデルをもてば、理論全体もモデルをもつ、という主張です。この章では、この定理を出発点に、構造そのものを研究するモデル理論に進みます。</p>

            <p className="leading-relaxed">まず、コンパクト性定理の使い方を2つの型に分けて練習します。新しい元を足して思いがけないモデルを作る型と、有限の場合の解をつなぎ合わせて無限の場合の解を得る型です。どちらも、後の章で繰り返し現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非標準的なモデル</h2>

            <p className="leading-relaxed">定数記号を追加し、それが満たすべき条件を無限個並べます。有限個なら標準の構造で満たせるので、コンパクト性により全部を満たすモデルが得られます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (超実数体)">
                <p>実数の順序体に、すべての実数を定数として加えた言語で考え、その構造で真な文の全体を <InlineMath math="T" /> とする。<InlineMath math="T" /> に、新しい定数 <InlineMath math="\epsilon" /> についての文 <InlineMath math="0 \lt \epsilon" /> と、すべての <InlineMath math="n \geq 1" /> についての文 <InlineMath math="\epsilon \lt 1/n" /> を加えた理論のモデルを、ここでは<b>超実数体</b>（hyperreal field、非標準の実数体）という。<InlineMath math="\epsilon" /> の解釈を<b>無限小</b>（infinitesimal）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (超実数体の存在)">
                <p>追加した文の有限個を取り出すと、現れる <InlineMath math="n" /> の最大値を <InlineMath math="N" /> として、<InlineMath math="\epsilon" /> を <InlineMath math="1/(N + 1)" /> と解釈すれば実数の中で満たせる。よってコンパクト性定理により超実数体が存在する。その中の <InlineMath math="1/\epsilon" /> は、どの実数よりも大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">超実数体は、実数と同じ一階の文を満たします。一方で、上限の性質は失われます。上限の性質は部分集合全体についての主張で、一階の文ではないからです。</p>

            <Figure label="Figure 4.1-1" caption={<>超実数体の模式図。<InlineMath math="0" /> の周りを拡大すると、どの正の実数よりも小さい正の元が並んでいる</>}>
                <Fig421p />
            </Figure>

            <p className="leading-relaxed">次の例では、数学の性質が「ある大きな素数から先」で同じになることを示します。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (標数の移行原理)">
                <p>体の言語の文 <InlineMath math="\sigma" /> が、すべての標数 <InlineMath math="0" /> の体で成り立つならば、ある <InlineMath math="N" /> があって、標数が <InlineMath math="N" /> より大きいすべての体で <InlineMath math="\sigma" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>結論を否定すると、いくらでも大きい素数の標数をもつ体で <InlineMath math="\neg \sigma" /> が成り立つ。体の公理、<InlineMath math="\neg \sigma" />、すべての素数 <InlineMath math="p" /> についての文 <InlineMath math="1 + \dots + 1 \neq 0" />（<InlineMath math="p" /> 個の和）を合わせた理論を考える。有限部分は、十分大きい標数の体がモデルになる。コンパクト性定理によりモデルがあるが、それは標数 <InlineMath math="0" /> の体で <InlineMath math="\neg \sigma" /> をみたすので、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">移行原理の対偶を使うと、公理化できない性質も見つかります。</p>

            <ContentBox type="example" title="Example 4.1-2 (公理化できない性質)">
                <p>「標数が正である」体の全体を、ちょうどモデルにもつ理論はない。そのような理論 <InlineMath math="T" /> があると、<InlineMath math="T" /> とすべての <InlineMath math="p \cdot 1 \neq 0" /> を合わせた理論の有限部分はモデルをもつので、標数 <InlineMath math="0" /> の <InlineMath math="T" /> のモデルができてしまう。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限近似の論法</h2>

            <p className="leading-relaxed">今度は、有限の場合に解けることから、無限の場合の解を導きます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (順序の拡張)">
                <p>集合 <InlineMath math="X" /> の上の任意の半順序は、<InlineMath math="X" /> の上の全順序に拡張できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限の半順序集合では、極小元を順に取り出して並べれば全順序に拡張できる。一般の場合は、各元を定数とし、2項関係記号 <InlineMath math="R" /> を用いて「<InlineMath math="R" /> は全順序」という公理と、もとの順序で <InlineMath math="a \leq b" /> となる組についての文 <InlineMath math="R(a, b)" />、異なる元についての文 <InlineMath math="a \neq b" /> を考える。有限部分に現れる定数は有限個なので、有限の場合からモデルがある。得られたモデルの <InlineMath math="R" /> を定数の上に制限すれば、求める全順序になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">順序の拡張が具体的に何をするかを、整除の順序で見ます。</p>

            <ContentBox type="example" title="Example 4.1-3 (2つの元の比較)">
                <p>正の整数の整除による順序では、<InlineMath math="2" /> と <InlineMath math="3" /> は比較できない。通常の大小順序は、この順序の拡張の1つである。<InlineMath math="2" /> より <InlineMath math="3" /> を小さくした別の拡張も作れる。</p>
            </ContentBox>

            <p className="leading-relaxed">有限近似の考え方は、組合せ論でも重要です。無限の場合の定理は、後の章で識別できない列を作るときに使います。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (ラムゼーの定理)">
                <p><InlineMath math="n, k \geq 1" /> とする。無限集合 <InlineMath math="X" /> の <InlineMath math="n" /> 元部分集合の全体を <InlineMath math="k" /> 色で塗ると、ある無限集合 <InlineMath math="H \subseteq X" /> の <InlineMath math="n" /> 元部分集合はすべて同じ色になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X = \mathbb{N}" /> としてよい。<InlineMath math="n = 1" /> は鳩の巣原理による。<InlineMath math="n + 1" /> の場合を示す。<InlineMath math="X_0 = \mathbb{N}" /> とする。<InlineMath math="a_i = \min X_i" /> をとり、<InlineMath math="X_i \setminus \{ a_i \}" /> の <InlineMath math="n" /> 元部分集合 <InlineMath math="s" /> を、<InlineMath math="s \cup \{ a_i \}" /> の色で塗る。帰納法の仮定により、単色の無限集合 <InlineMath math="X_{i+1} \subseteq X_i \setminus \{ a_i \}" /> があり、その色を <InlineMath math="c_i" /> とする。無限個の <InlineMath math="i" /> で <InlineMath math="c_i" /> は同じ色 <InlineMath math="c" /> になる。そのような <InlineMath math="a_i" /> の全体を <InlineMath math="H" /> とする。<InlineMath math="H" /> の <InlineMath math="(n+1)" /> 元部分集合の最小の元を <InlineMath math="a_i" /> とすれば、残りは <InlineMath math="X_{i+1}" /> に含まれるので、色は <InlineMath math="c_i = c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の意味を、人間関係の言葉に置き換えて確かめます。</p>

            <ContentBox type="example" title="Example 4.1-4 (友人関係の場合)">
                <p>無限人の集まりで、各2人が知り合いか否かを2色に塗る。定理により、全員が知り合いの無限の部分集合か、誰も知り合いでない無限の部分集合が必ずある。</p>
            </ContentBox>

            <p className="leading-relaxed">無限の場合の定理からは、有限の場合の定理も導けます。</p>

            <ContentBox type="remark" title="有限版の導出">
                <p>どんな大きさ <InlineMath math="m" /> に対しても、十分大きい有限集合なら大きさ <InlineMath math="m" /> の単色部分がある、という有限版の定理は、無限版からコンパクト性で導けます。反例となる有限の塗り分けがいくらでも大きく作れるなら、それらをつないで、単色の大きさ <InlineMath math="m" /> の部分をもたない無限の塗り分けができてしまうからです。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの型の論法は、この章の残りで繰り返し使います。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>新しい定数と無限個の条件を加えると、コンパクト性により非標準的なモデルが得られる。</li>
                    <li>標数 <InlineMath math="0" /> で成り立つ一階の文は、十分大きい標数でも成り立つ。</li>
                    <li>半順序の拡張やラムゼーの定理は、有限の場合と無限の場合を結ぶ議論の例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
